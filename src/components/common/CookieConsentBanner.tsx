/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CookiePreferencesModal } from './CookiePreferencesModal';

/**
 * Manages user-initiated Cookie Preferences modal without interrupting first paint
 * with an arrival popup banner. Triggered via footer "Cookie Preferences" control.
 */
export function CookieConsentBanner() {
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);

  useEffect(() => {
    const handleOpenModal = () => {
      setShowPreferencesModal(true);
    };

    window.addEventListener('dialpulse_open_cookie_preferences', handleOpenModal);
    return () => {
      window.removeEventListener('dialpulse_open_cookie_preferences', handleOpenModal);
    };
  }, []);

  return (
    <CookiePreferencesModal
      isOpen={showPreferencesModal}
      onClose={() => setShowPreferencesModal(false)}
      onSave={() => setShowPreferencesModal(false)}
    />
  );
}
