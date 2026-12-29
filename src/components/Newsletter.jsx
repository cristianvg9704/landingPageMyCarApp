import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

// Formulario de Brevo (https://www.brevo.com). Se envía por AJAX al mismo endpoint del formulario embebido.
const BREVO_FORM_URL =
  'https://5d432e56.sibforms.com/serve/MUIFAP6DJOe22tOpFrHBWjMrkC8pBwYK4g5OzOXnbsdaW4DTCRo7UmIfAAcdvvUiLRB7eFjY84t9HGln5vw-uMc-cb3nG-qyCK2JGLYhRv3w5HTlKpQypj6qqHcLo31xBypubQeYH7sre1IXXukFYD1INpr5ryQy-F2cYs0IQHQDMCPncjkc1newKiWwYt1jMkbKn4TSMIoxLxeSiw==';

const Newsletter = () => {
  const { lang, t } = useLanguage();
  const tr = t.newsletter;
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`${BREVO_FORM_URL}?isAjax=1`, { method: 'POST', body: new FormData(form) });
      const data = await res.json();
      if (data && data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent';

  return (
    <section id="newsletter" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-600 to-blue-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {tr.title}
        </h2>
        <p className="text-xl text-indigo-100 mb-8">
          {tr.subtitle}
        </p>

        <div className="bg-white rounded-xl p-8 shadow-2xl">
          <form
            id="sib-form"
            method="POST"
            action={BREVO_FORM_URL}
            data-type="subscription"
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label htmlFor="EMAIL" className="block text-left text-sm font-medium text-gray-700 mb-1">
                  {tr.email} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="EMAIL"
                  name="EMAIL"
                  required
                  maxLength={200}
                  autoComplete="email"
                  placeholder={tr.emailPlaceholder}
                  className={inputClass}
                />
              </div>

              <div className="flex-1">
                <label htmlFor="NOMBRE" className="block text-left text-sm font-medium text-gray-700 mb-1">
                  {tr.name} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="NOMBRE"
                  name="NOMBRE"
                  required
                  maxLength={200}
                  autoComplete="given-name"
                  placeholder={tr.namePlaceholder}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Campo anti-spam de Brevo: debe quedar vacío y fuera de pantalla */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px' }}>
              <input type="text" name="email_address_check" defaultValue="" tabIndex={-1} autoComplete="off" />
            </div>
            <input type="hidden" name="locale" value={lang} />

            <div aria-live="polite">
              {status === 'success' && (
                <p className="rounded-lg border border-green-400 bg-green-50 px-4 py-3 text-left text-green-900">
                  {tr.success}
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-lg border border-red-400 bg-red-50 px-4 py-3 text-left text-red-900">
                  {tr.error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? tr.sending : tr.submit}
            </button>
          </form>
        </div>

        <p className="text-indigo-100 text-sm mt-6">
          {tr.privacyNote}
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
