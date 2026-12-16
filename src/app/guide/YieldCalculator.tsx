'use client';

import { useState } from 'react';
import styles from './guide.module.css';

const fields = [
  ['Вложения с отделкой, ₽', 30000000],
  ['Цена ночи, ₽', 12000],
  ['Оплаченные ночи за год', 140],
  ['Комиссия, %', 25],
  ['Прочие расходы за год, ₽', 360000]
] as const;

const money = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });

export default function YieldCalculator() {
  const [values, setValues] = useState(fields.map(([, value]) => String(value)));
  const [cost, rate, nights, fee, expenses] = values.map(Number);
  const valid = values.every(value => value !== '' && Number(value) >= 0 && Number(value) <= 1e12)
    && cost > 0 && Number.isInteger(nights) && nights <= 366 && fee <= 100;
  const income = rate * nights * (1 - fee / 100) - expenses;

  return (
    <div className={styles.calculator}>
      <h3>Калькулятор доходности аренды</h3>
      <p>Подставьте свои суммы вместо примера. Комиссия считается от выручки. Уборку и содержание включите в прочие расходы.</p>
      {fields.map(([label], i) => (
        <label key={label}>{label}
          <input type="number" min={i === 0 ? 0.01 : 0} max={i === 2 ? 366 : i === 3 ? 100 : 1e12}
            step={i === 2 ? 1 : 'any'} value={values[i]} onChange={event => setValues(values.with(i, event.currentTarget.value))} />
        </label>
      ))}
      <output>{valid
        ? `${money.format(income)}\u00A0₽ в\u00A0год\u00A0— ${(income / cost * 100).toLocaleString('ru-RU', { maximumFractionDigits: 2 })}% до\u00A0налогов и\u00A0платежей по\u00A0кредиту`
        : 'Проверьте суммы, число ночей от\u00A00 до\u00A0366 и\u00A0комиссию от\u00A00 до\u00A0100%.'}</output>
    </div>
  );
}
