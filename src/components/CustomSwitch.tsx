'use client';

import React from 'react';

interface CustomSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
}

export function CustomSwitch({ checked, onChange, ariaLabel }: CustomSwitchProps) {
  return (
    <label className="c-switch" aria-label={ariaLabel}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="c-switch-track">
        <span className="c-switch-thumb" />
      </span>
    </label>
  );
}
