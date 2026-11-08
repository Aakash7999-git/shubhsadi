import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { applyLanguage, supportedLanguages } from '../../i18n'

export default function LanguageSelector({ isMobile = false, onSelect }) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)

  const currentCode = i18n.language || 'en'
  const currentLang =
    supportedLanguages.find((l) => l.code === currentCode) || supportedLanguages[0]

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  function handleLanguageChange(code) {
    applyLanguage(code)
    i18n.changeLanguage(code)
    setOpen(false)
    if (onSelect) onSelect(code)
  }

  if (isMobile) {
    return (
      <div className="mobile-language-selector">
        <label htmlFor="mobile-lang-select" className="mobile-lang-label">
          <span aria-hidden="true">🌐</span> भाषा / Language:
        </label>
        <div className="mobile-lang-grid">
          {supportedLanguages.map((lang) => {
            const isSelected = lang.code === currentCode
            return (
              <button
                key={lang.code}
                type="button"
                className={`mobile-lang-pill${isSelected ? ' is-active' : ''}`}
                onClick={() => handleLanguageChange(lang.code)}
                aria-pressed={isSelected}
              >
                <span className="lang-native">{lang.native}</span>
                <span className="lang-en">({lang.name})</span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="language-selector-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="lang-trigger-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Language selector. Current language: ${currentLang.name} (${currentLang.native})`}
        title={`Language: ${currentLang.name} (${currentLang.native})`}
      >
        <span className="lang-globe-icon" aria-hidden="true">
          🌐
        </span>
        <span className="lang-text-label">Language</span>
        <span className={`lang-arrow${open ? ' is-open' : ''}`} aria-hidden="true">
          ▼
        </span>
      </button>

      {open && (
        <ul className="lang-menu" role="listbox" aria-label="Select website language">
          {supportedLanguages.map((lang) => {
            const isSelected = lang.code === currentCode
            return (
              <li key={lang.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`lang-option-btn${isSelected ? ' is-selected' : ''}`}
                  onClick={() => handleLanguageChange(lang.code)}
                >
                  <span className="lang-opt-native">{lang.native}</span>
                  <span className="lang-opt-name">{lang.name}</span>
                  {isSelected && <span className="lang-check" aria-hidden="true">✓</span>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

