import React, { useId, useState } from 'react';
import { parseDomain } from '../../lib/parseDomain';
import { ArrowTile } from '../services/shared';

/** One-field start of the free check. Hands a clean domain to the full form lower down the page. */
export const UrlCheckForm: React.FC<{ onCheck: (domain: string) => void }> = ({ onCheck }) => {
  const id = useId();
  const [url, setUrl] = useState('');
  const [error, setError] = useState(false);
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const host = parseDomain(url);
        setError(!host);
        if (host) onCheck(host);
      }}
      className="max-w-[480px]"
    >
      <label htmlFor={id} className="mb-2.5 block text-[15px] text-[#d5dce6]">
        See where you are today
      </label>
      <div
        className={`flex flex-col gap-2 rounded-[18px] border bg-[#0c1020] p-2 focus-within:border-[#a78bfa] sm:flex-row ${
          error ? 'border-[#fda4af]' : 'border-white/20'
        }`}
      >
        <input
          id={id}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourcompany.com"
          inputMode="url"
          autoComplete="url"
          aria-invalid={error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-h-[46px] min-w-0 flex-1 bg-transparent px-3 text-[16px] text-white placeholder:text-[#8b93a6] focus:outline-none"
        />
        <button type="submit" className="aph-btn-primary shrink-0 gap-2">
          Check my brand <ArrowTile />
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[14px] text-[#fda4af]">
          Enter a website like yourcompany.com.
        </p>
      )}
    </form>
  );
};
