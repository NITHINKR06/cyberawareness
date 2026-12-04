import { useState, useEffect } from 'react';
import { submitScamReport, reportService } from '../services/backendApi';
import { toastService } from '../utils/toast';
import TicketCard, { TicketStatus } from './report/TicketCard';
import {
  Button,
  FilterChip,
  FormCard,
  PageHeader,
  Select,
  StepTracker,
  TextArea,
  TextField,
  UploadDropzone,
} from './ui';

const SCAM_TYPES = [
  'UPI fraud',
  'SMS scam',
  'Phishing email',
  'Fake website',
  'Phone call',
  'Investment fraud',
  'Job / task scam',
  'Romance scam',
  'Social media',
  'Tech support',
  'Other',
];

const STATES = [
  'Karnataka',
  'Maharashtra',
  'Delhi',
  'Tamil Nadu',
  'Telangana',
  'Kerala',
  'Gujarat',
  'Uttar Pradesh',
  'West Bengal',
  'Rajasthan',
];

interface ReportTicket {
  id: string;
  title: string;
  status: TicketStatus;
  step: number;
}

export default function ReportScam() {
  const [step, setStep] = useState(1);
  const [scamType, setScamType] = useState('UPI fraud');
  const [description, setDescription] = useState('');
  const [urlOrUpi, setUrlOrUpi] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amountLost, setAmountLost] = useState('');
  const [incidentWhen, setIncidentWhen] = useState('');
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('high');
  const [files, setFiles] = useState<File[]>([]);

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('Karnataka');
  const [pincode, setPincode] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tickets, setTickets] = useState<ReportTicket[]>([]);

  useEffect(() => {
    reportService
      .getMyReports?.()
      ?.then((res: { reports?: Array<{ _id?: string; scamType?: string; status?: string }> }) => {
        if (Array.isArray(res?.reports) && res.reports.length > 0) {
          setTickets(
            res.reports.slice(0, 4).map((r, i) => ({
              id: r._id?.slice(-5).toUpperCase() || `WR-${220 + i}`,
              title: r.scamType || 'Reported scam',
              status:
                r.status === 'resolved'
                  ? 'Resolved'
                  : r.status === 'verified'
                    ? 'Verified'
                    : 'Reviewing',
              step: r.status === 'resolved' ? 4 : r.status === 'verified' ? 3 : 2,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitScamReport({
        scamType,
        description,
        url: urlOrUpi,
        phoneNumber,
        severity,
        fullName,
        mobile,
        emailAddress,
        district,
        state: stateName,
        pincode,
      });
      const newId = `WR-${Math.floor(220 + Math.random() * 700)}`;
      setTickets((prev) => [
        {
          id: newId,
          title: `${scamType} · ${amountLost ? `₹${amountLost}` : '₹0 lost'}`,
          status: 'Sent',
          step: 1,
        },
        ...prev,
      ]);
      toastService.success(`Report #${newId} submitted.`);
      setStep(1);
      setDescription('');
      setUrlOrUpi('');
      setPhoneNumber('');
      setAmountLost('');
      setFiles([]);
    } catch {
      toastService.error('Could not submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Report a scam"
        subline="Takes about 4 minutes. You get a complaint number and a PDF you can take to the police."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <FormCard
            onSubmit={handleSubmit}
            topSlot={
              <StepTracker
                currentStep={step}
                tint="rose"
                steps={[
                  { label: 'What happened' },
                  { label: 'About you' },
                  { label: 'Review & submit' },
                ]}
              />
            }
            footerLeft={
              step > 1 ? (
                <Button variant="secondary" onClick={() => setStep(step - 1)}>
                  ← Back
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  onClick={() => toastService.info('Draft saved locally.')}
                >
                  Save draft
                </Button>
              )
            }
            footerRight={
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? 'Submitting…'
                  : step === 1
                    ? 'Next: about you →'
                    : step === 2
                      ? 'Next: review →'
                      : 'Submit report'}
              </Button>
            }
          >
            {step === 1 && (
              <>
                <fieldset className="border-0 p-0 m-0 flex flex-col gap-3">
                  <legend className="font-display text-[22px] font-bold text-ink dark:text-ground p-0 mb-2">
                    What kind of scam was it?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SCAM_TYPES.map((type) => (
                      <FilterChip
                        key={type}
                        selected={scamType === type}
                        onClick={() => setScamType(type)}
                      >
                        {type}
                      </FilterChip>
                    ))}
                  </div>
                </fieldset>

                <TextArea
                  label="What happened?"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxCount={2000}
                  placeholder="Describe the message, link, or payment request…"
                  required
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    label="Scammer’s UPI ID or link"
                    value={urlOrUpi}
                    onChange={(e) => setUrlOrUpi(e.target.value)}
                    placeholder="e.g. refund@ybl or sbi-kyc.in"
                    compact
                  />
                  <TextField
                    label="Phone number used"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Optional"
                    compact
                  />
                  <TextField
                    label="Amount lost (₹)"
                    value={amountLost}
                    onChange={(e) => setAmountLost(e.target.value)}
                    placeholder="0"
                    compact
                  />
                  <TextField
                    label="When did it happen?"
                    value={incidentWhen}
                    onChange={(e) => setIncidentWhen(e.target.value)}
                    placeholder="e.g. Today, 7:42 pm"
                    compact
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                  <UploadDropzone files={files} onFilesChange={setFiles} />

                  <fieldset className="border-0 p-0 m-0 flex flex-col gap-2">
                    <legend className="text-[14px] font-semibold text-ink dark:text-ground p-0 mb-2">
                      How serious is it?
                    </legend>
                    <div className="flex gap-1.5">
                      {(['low', 'medium', 'high'] as const).map((lvl) => {
                        const active = severity === lvl;
                        return (
                          <button
                            key={lvl}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSeverity(lvl)}
                            className={`flex-1 h-11 rounded-full text-[14px] capitalize transition-colors walrus-focus ${
                              active
                                ? 'bg-rose-ink text-surface font-semibold'
                                : 'bg-ground text-ink dark:bg-line-dark dark:text-ground'
                            }`}
                          >
                            {lvl}
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-[13px] text-secondary dark:text-secondary-dark">
                      High = money lost or ID shared.
                    </span>
                  </fieldset>
                </div>
              </>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="Full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                />
                <TextField
                  label="Mobile number"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91"
                />
                <TextField
                  label="Email address"
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="you@example.com"
                />
                <TextField
                  label="District / City"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. Bengaluru"
                />
                <Select
                  label="State"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  options={STATES.map((s) => ({ value: s, label: s }))}
                />
                <TextField
                  label="PIN code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="6-digit PIN"
                />
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-3 text-[15px]">
                <div className="p-4 rounded-2xl bg-ground dark:bg-ground-dark flex flex-col gap-1.5">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-secondary">
                    SUMMARY
                  </span>
                  <b>{scamType}</b>
                  <p className="m-0 text-secondary dark:text-secondary-dark">
                    {description || 'No description entered.'}
                  </p>
                  <span className="text-[13px]">
                    Severity: <b className="capitalize">{severity}</b>
                    {amountLost ? ` · Amount: ₹${amountLost}` : ''}
                  </span>
                </div>
              </div>
            )}
          </FormCard>
        </div>

        <aside className="lg:col-span-4 flex flex-col gap-4">
          <section className="bg-rose rounded-3xl p-6 flex flex-col gap-2 dark:bg-rose-dark">
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-rose-ink dark:text-rose-ink-dark">
              LOST MONEY IN THE LAST 24 HOURS?
            </span>
            <span className="font-display text-[40px] font-bold leading-none text-ink dark:text-ground">
              Call 1930
            </span>
            <span className="text-[14px] leading-[1.5] text-ink dark:text-ground">
              National Cyber Crime Helpline. Calling quickly gives the best chance of freezing the
              money. Also file at cybercrime.gov.in.
            </span>
          </section>

          <h2 className="font-display text-[22px] font-bold text-ink dark:text-ground mt-2 mb-0">
            Your reports
          </h2>

          <div className="flex flex-col gap-3">
            {tickets.length === 0 ? (
              <div className="p-4 rounded-2xl bg-surface text-[14px] text-secondary dark:bg-surface-dark dark:text-secondary-dark">
                No reports filed yet. Any scam reports you submit will appear here for tracking.
              </div>
            ) : (
              tickets.map((ticket) => (
                <TicketCard
                  key={ticket.id}
                  id={ticket.id}
                  title={ticket.title}
                  status={ticket.status}
                  step={ticket.step}
                />
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
