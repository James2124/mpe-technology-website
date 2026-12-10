import type { EnquiryType } from "../lib/types";
import { ENQUIRY_TYPE_LABELS } from "../lib/enquiry-types";

/** One enquiry type is sent as is; several let the visitor choose, the first being the default. */
export function EnquiryForm({
  enquiryTypes,
  submitLabel = "Send enquiry",
}: {
  enquiryTypes: [EnquiryType, ...EnquiryType[]];
  submitLabel?: string;
}) {
  return (
    <form action="/api/enquiries" method="post" data-reveal="stagger" data-reveal-delay="1">
      {enquiryTypes.length === 1 ? (
        <input type="hidden" name="enquiryType" value={enquiryTypes[0]} />
      ) : (
        <label>
          <span>What do you need? *</span>
          <select name="enquiryType" required defaultValue={enquiryTypes[0]}>
            {enquiryTypes.map((type) => (
              <option key={type} value={type}>{ENQUIRY_TYPE_LABELS[type]}</option>
            ))}
          </select>
        </label>
      )}
      <div className="form-row">
        <label><span>Your name *</span><input name="name" required autoComplete="name" /></label>
        <label><span>Company</span><input name="company" autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label><span>Email *</span><input type="email" name="email" required autoComplete="email" /></label>
        <label><span>Phone / WhatsApp</span><input name="phone" autoComplete="tel" /></label>
      </div>
      <label><span>Tell us what you need *</span><textarea name="message" required rows={6} placeholder="Describe the equipment, application or job you need help with..." /></label>
      <button className="primary-btn form-submit" type="submit" data-magnetic>{submitLabel} <span>→</span></button>
    </form>
  );
}
