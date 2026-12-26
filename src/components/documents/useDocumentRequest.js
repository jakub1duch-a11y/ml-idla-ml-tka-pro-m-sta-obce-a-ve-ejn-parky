import {intake} from '@/components/forms/webIntake';
import { useInquiryAttachments, uploadInquiryAttachments } from '@/components/forms/InquiryAttachments';
import { useRef, useState } from 'react';
import { trackDocumentRequest } from '@/lib/ga4';


export default function useDocumentRequest(initialValues) {
  const attachments = useInquiryAttachments();
  const [values, setValues] = useState(initialValues);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const pending = useRef(false);
  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  };
  const submit = async (event) => {
    event.preventDefault();
    if (pending.current || sent) return;
    if (!values.name.trim() || !values.email.trim() || !values.phone?.trim() || !values.document.trim() || !values.consent) {
      setError('Vyplňte jméno, e-mail, telefonní číslo a požadované podklady a potvrďte souhlas.');
      return;
    }
    const phone = values.phone.trim();
    const digits = phone.replace(/\D/g, '');
    if (!/^\+?[0-9 ()-]+$/.test(phone) || digits.length < 9 || digits.length > 15) {
      setError('Zadejte platné telefonní číslo včetně případné mezinárodní předvolby.');
      return;
    }
    pending.current = true;
    setSending(true);
    setError('');
    try {
      const uploaded = await uploadInquiryAttachments(attachments.files);
      const record = await intake('documents', { ...uploaded,
        name: values.name.trim(), email: values.email.trim().toLowerCase(), phone: phone,
        firma:values.company.trim(), produkt:values.product.trim(), service_type: 'technical_documents', status: 'new',
        message: ['ŽÁDOST O TECHNICKÉ PODKLADY', `Podklady: ${values.document.trim()}`,
          values.product.trim() && `Produkt: ${values.product.trim()}`,
          values.company.trim() && `Firma / organizace: ${values.company.trim()}`,
          values.details.trim() && `Účel / projekt: ${values.details.trim()}`,
          `Souhlas se zpracováním kontaktních údajů pro vyřízení žádosti: ano`,
        ].filter(Boolean).join('\n\n'),
      });
      if (!record?.id) throw new Error('Žádost nebyla potvrzena.');
      setSent(true);
      void trackDocumentRequest(record.id);
    } catch {
      setError('Žádost se nepodařilo uložit. Zkuste ji prosím odeslat znovu.');
      return;
    } finally {
      pending.current = false;
      setSending(false);
    }
    // Secondary Ads mapping is deliberately not emitted until the account and microconversion goal are verified.
  };
  return { attachments, values, change, submit, sending, sent, error };
}
