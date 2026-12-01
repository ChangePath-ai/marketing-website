import { isWorkEmail } from '../lib/work-email.js';
import { brevo, clean, cleanEmail, env, handler, HttpError, notifyTeam, siteOrigin } from '../lib/brevo.js';

const FUNCTIONS = ['Product', 'Design', 'Marketing', 'Sales', 'Legal', 'Finance', 'Other'];

// Waitlist / pilot sign-up. Creates the contact through Brevo's double opt-in
// flow: Brevo emails a confirmation link and only adds the contact to the list
// once it is clicked.
export default handler(async (body, req) => {
  // Honeypot: real visitors never see or fill the "website" field.
  if (clean(body.website)) return {};

  const audience = body.audience === 'employers' ? 'employers' : 'talent';
  const lang = body.lang === 'de' ? 'de' : 'en';
  const email = cleanEmail(body.email);
  const firstName = clean(body.firstName);
  const lastName = clean(body.lastName);
  if (!firstName || !lastName) throw new HttpError(400, 'missing_name');
  if (body.consent !== true) throw new HttpError(400, 'missing_consent');

  // Brevo names its built-in name fields by account language (FIRSTNAME/LASTNAME or
  // VORNAME/NACHNAME) and silently drops unknown ones, so send both spellings.
  const attributes = {
    FIRSTNAME: firstName, LASTNAME: lastName, VORNAME: firstName, NACHNAME: lastName,
    SPRACHE: lang.toUpperCase(), AUDIENCE: audience
  };

  if (audience === 'talent') {
    const picked = (Array.isArray(body.functions) ? body.functions : []).filter(f => FUNCTIONS.includes(f));
    const other = clean(body.otherFunction);
    const fns = [...new Set(picked)].map(f => (f === 'Other' && other ? `Other: ${other}` : f));
    if (fns.length) attributes.FUNCTIONS = fns.join(', ');
  } else {
    if (!isWorkEmail(email)) throw new HttpError(400, 'personal_email');
    const company = clean(body.company);
    if (!company) throw new HttpError(400, 'missing_company');
    attributes.COMPANY = company;
    const role = clean(body.role);
    if (role) attributes.HIRING_ROLE = role;
  }

  const listId = Number(env(audience === 'employers' ? 'BREVO_LIST_ID_EMPLOYERS' : 'BREVO_LIST_ID_TALENT'));
  const templateId = Number(env(lang === 'de' ? 'BREVO_DOI_TEMPLATE_ID_DE' : 'BREVO_DOI_TEMPLATE_ID_EN', { required: false }) || env('BREVO_DOI_TEMPLATE_ID'));
  const redirectionUrl = env('BREVO_DOI_REDIRECT_URL', { required: false }) || `${siteOrigin(req)}/email-confirmed?lang=${lang}`;

  const send = attrs => brevo('/contacts/doubleOptinConfirmation', {
    body: { email, attributes: attrs, includeListIds: [listId], templateId, redirectionUrl }
  });
  let r = await send(attributes);
  // SPRACHE is a pre-existing field in the Brevo account; if Brevo rejects its value
  // (e.g. the field type changes), still save the sign-up without it.
  if (!r.ok && r.status === 400 && /SPRACHE/i.test(JSON.stringify(r.data))) {
    console.error('brevo rejected SPRACHE, retrying without it', r.data);
    const { SPRACHE, ...rest } = attributes;
    r = await send(rest);
  }
  if (!r.ok) {
    if (r.status === 400 && /email/i.test(JSON.stringify(r.data))) throw new HttpError(400, 'invalid_email');
    console.error('brevo doi failed', r.status, r.data);
    throw new HttpError(502, 'upstream');
  }

  if (audience === 'employers') {
    await notifyTeam(`New pilot request: ${attributes.COMPANY}`, [
      ['Name', `${firstName} ${lastName}`],
      ['Email', email],
      ['Company', attributes.COMPANY],
      ['Hiring for', attributes.HIRING_ROLE],
      ['Language', attributes.SPRACHE],
      ['Note', 'Double opt-in pending until they click the confirmation email.']
    ]);
  }

  return {};
});
