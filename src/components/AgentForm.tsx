'use client';

import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { asset } from '@/lib/asset';
import { isPhone } from '@/lib/contact';
import { CONTACTS, PURPOSES } from '@/lib/content';
import { findPlan, planId, type Plan } from '@/lib/guide/images';
import { INTEREST_EVENT, type RequestType } from '@/lib/interest';
import { useLead } from '@/lib/useLead';
import PhoneInput from './PhoneInput';

export function ContactRequest() {
  const params = useSearchParams();
  const requestType = params.get('intent') === 'viewing' ? 'viewing' : 'price';
  const plan = findPlan(params.get('plan'));

  return <AgentForm key={`${requestType}:${plan?.path ?? ''}`} requestType={requestType} plan={plan} />;
}

export default function AgentForm({
  requestType = 'price', plan
}: { requestType?: RequestType; plan?: Plan } = {}) {
  const { status, send } = useLead();
  const phoneErrorId = useId();
  const viewing = requestType === 'viewing';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneInvalid, setPhoneInvalid] = useState(false);
  const [purpose, setPurpose] = useState<string>('');
  const [interest, setInterest] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    const onInterest = (e: Event) => setInterest((e as CustomEvent<string>).detail || '');
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isPhone(phone)) {
      setPhoneInvalid(true);
      event.currentTarget.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }

    setPhoneInvalid(false);
    void send({
      form: 'agent',
      name,
      phone,
      purpose,
      interest,
      requestType,
      planId: plan && planId(plan.path),
      preferredTime: viewing ? preferredTime : undefined,
      website
    });
  };

  if (status === 'success') {
    return (
      <div className="form-done" role="status">
        <h2>{viewing ? 'Запрос на просмотр принят' : 'Заявка принята'}</h2>
        <p>Свяжемся с вами по номеру {phone}{viewing ? ' и согласуем время.' : '.'}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-busy={status === 'sending'} noValidate className="request-form">
      <h2>{viewing ? 'Записаться на просмотр' : 'Узнать цены и наличие'}</h2>
      {plan && (
        <figure className="request-plan">
          <a href={asset(plan.path)} target="_blank" rel="noopener" aria-label="Открыть схему в новой вкладке">
            <img src={asset(plan.path)} width={92} height={92} alt={plan.label} />
          </a>
          <figcaption>{plan.label}</figcaption>
        </figure>
      )}
      <label>
        Телефон
        <PhoneInput
          className="input"
          label="Телефон"
          value={phone}
          invalid={phoneInvalid}
          describedBy={phoneInvalid ? phoneErrorId : undefined}
          onChange={(value) => {
            setPhone(value);
            if (phoneInvalid && isPhone(value)) setPhoneInvalid(false);
          }}
        />
        {phoneInvalid && <span id={phoneErrorId} className="form-error" role="alert">Укажите номер телефона полностью</span>}
      </label>
      {viewing && (
        <label>
          Удобное время <span className="optional">необязательно</span>
          <input className="input" name="preferredTime" placeholder="Например, пятница после 16:00" maxLength={100} value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)} />
        </label>
      )}
      <details className="request-options">
        <summary>Дополнительные данные <ChevronDown size={18} aria-hidden /></summary>
        <label>
          Имя <span className="optional">необязательно</span>
          <input className="input" name="name" autoComplete="name" maxLength={200} value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Комментарий <span className="optional">необязательно</span>
          <input className="input" name="interest" maxLength={200} value={interest} onChange={(e) => setInterest(e.target.value)} />
        </label>
        {!viewing && (
          <fieldset>
            <legend>Цель покупки <span className="optional">необязательно</span></legend>
            <div className="request-purposes">
              {PURPOSES.map((option) => (
                <label className="chip" key={option}>
                  <input type="radio" name="purpose" value={option} checked={purpose === option} onChange={() => setPurpose(option)} />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </details>
      <label className="hp" aria-hidden="true">
        <span>Сайт</span>
        <input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      <button type="submit" className="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Отправляем…' : viewing ? 'Запросить просмотр' : 'Запросить цены'}
      </button>
      {status === 'error' && !phoneInvalid && (
        <div className="form-error" role="alert">Не удалось отправить заявку. Попробуйте ещё раз или <a href={CONTACTS.phoneHref}>позвоните {CONTACTS.phone}</a>.</div>
      )}
      <div className="request-disclosure">
        <Link href="/privacy">Как обрабатываются данные заявки</Link>
      </div>
    </form>
  );
}
