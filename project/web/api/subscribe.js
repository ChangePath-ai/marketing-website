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
  // The confirmation page shows the B2B copy by default; talent gets ?for=talent.
  const redirect = new URL(env('BREVO_DOI_REDIRECT_URL', { required: false }) || `${siteOrigin(req)}/email-confirmed`);
  redirect.searchParams.set('lang', lang);
  if (audience === 'talent') redirect.searchParams.set('for', 'talent');
  const redirectionUrl = redirect.toString();

  const send = attrs => brevo('/contacts/doubleOptinConfirmation', {
    body: { email, attributes: attrs, includeListIds: [listId], templateId, redirectionUrl }
  });
  // VORNAME/NACHNAME/SPRACHE depend on how the Brevo account is set up. If Brevo
  // rejects a request, retry with fewer of them, ending with the payload that is
  // known to work, so a field mismatch can never block a sign-up.
  const { SPRACHE, VORNAME, NACHNAME, ...base } = attributes;
  const { HIRING_ROLE, ...minimal } = base; // the role still reaches the team notification
  const attempts = [attributes, { ...base, VORNAME, NACHNAME }, base, minimal];
  let r;
  for (const attrs of attempts) {
    r = await send(attrs);
    if (r.ok || r.status !== 400) break;
    console.error('brevo doi rejected, retrying with fewer attributes', Object.keys(attrs), r.data);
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
