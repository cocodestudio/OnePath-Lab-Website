'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  Mail, Lock, User, Phone, Building2, Users, CheckCircle2, ArrowRight,
  ShieldCheck, Activity, ChevronDown, Tag, AlertCircle, Check, Eye, EyeOff, X
} from 'lucide-react'
import { useToast } from '../components/ui/toast'

const patientOptions = [
  { label: '1 - 50 Patients / day', value: '1-50', tag: 'Included', included: true },
  { label: '51 - 200 Patients / day', value: '51-200', tag: '+ Additional charge', included: false },
  { label: '201 - 500 Patients / day', value: '201-500', tag: '+ Additional charge', included: false },
  { label: '500+ Patients / day', value: '500+', tag: '+ Additional charge', included: false },
]

export default function TrialForm() {
  const toast = useToast()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    labName: '',
    patientCount: '1-50',
    referralCode: '',
  })
  const [selectedPlan, setSelectedPlan] = useState<'6month' | '1year'>('1year')
  const [showPassword, setShowPassword] = useState(false)
  const [hasReadTerms, setHasReadTerms] = useState(false)
  const [hasReadPrivacy, setHasReadPrivacy] = useState(false)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [showPolicyPopup, setShowPolicyPopup] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isAutoApproved, setIsAutoApproved] = useState(false)
  const [error, setError] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [touchedPassword, setTouchedPassword] = useState(false)
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [isSendingOtp, setIsSendingOtp] = useState(false)
  const [otpCode, setOtpCode] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const volumeButtonRef = useRef<HTMLButtonElement>(null)
  const otpInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (resendCooldown <= 0) return
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [resendCooldown])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isDropdownOpen) {
        setIsDropdownOpen(false)
        volumeButtonRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isDropdownOpen])

  useEffect(() => {
    if (typeof window === 'undefined') return
    let active = true
    const params = new URLSearchParams(window.location.search)
    const refParam = params.get('ref') || params.get('referral')
    const planParam = params.get('plan')
    if (refParam || planParam === '6month' || planParam === '1year') {
      queueMicrotask(() => {
        if (!active) return
        if (refParam) {
          setFormData((prev) => ({ ...prev, referralCode: refParam.trim().toUpperCase() }))
        }
        if (planParam === '6month' || planParam === '1year') {
          setSelectedPlan(planParam)
        }
      })
    }
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (isOtpSent) {
      otpInputRef.current?.focus()
    }
  }, [isOtpSent])

  useEffect(() => {
    if (!showPolicyPopup) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowPolicyPopup(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [showPolicyPopup])

  const isPolicyUnlocked = hasReadTerms && hasReadPrivacy

  // Password validation rules matching backend AuthController.php
  const pwd = formData.password
  const hasMinLength = pwd.length >= 8
  const hasMixedCase = /[a-z]/.test(pwd) && /[A-Z]/.test(pwd)
  const hasNumber = /[0-9]/.test(pwd)
  const isPasswordValid = hasMinLength && hasMixedCase && hasNumber

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')
  }

  const handleDropdownSelect = (value: string) => {
    setFormData((prev) => ({ ...prev, patientCount: value }))
    setIsDropdownOpen(false)
    setError('')
    volumeButtonRef.current?.focus()
  }

  const handleAgreementAreaClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.closest('a')) {
      return
    }
    if (!isPolicyUnlocked) {
      e.preventDefault()
      setShowPolicyPopup(true)
    }
  }

  const validateForm = (): boolean => {
    setError('')

    if (!formData.name.trim()) {
      const msg = 'Please enter your full name.'
      setError(msg)
      toast.error('Full Name Required', msg)
      return false
    }

    const cleanPhone = formData.phone.replace(/\D/g, '')
    if (!cleanPhone || cleanPhone.length < 10) {
      const msg = 'Please enter a valid 10-digit mobile number.'
      setError(msg)
      toast.error('Mobile Number Required', msg)
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      const msg = 'Please enter a valid email address.'
      setError(msg)
      toast.error('Email Address Required', msg)
      return false
    }

    if (!formData.password) {
      const msg = 'Please create a password for your account.'
      setTouchedPassword(true)
      setError(msg)
      toast.error('Password Required', msg)
      return false
    }

    if (!isPasswordValid) {
      const msg = 'Password must have at least 8 characters, with uppercase, lowercase, and a number.'
      setTouchedPassword(true)
      setError(msg)
      toast.error('Weak Password', msg)
      return false
    }

    if (!formData.labName.trim()) {
      const msg = 'Please enter your laboratory name.'
      setError(msg)
      toast.error('Lab Name Required', msg)
      return false
    }

    if (!formData.patientCount) {
      const msg = 'Please select daily patient volume.'
      setError(msg)
      toast.error('Workload Required', msg)
      return false
    }

    if (!hasReadTerms || !hasReadPrivacy) {
      const msg = !hasReadTerms && !hasReadPrivacy
        ? 'Please review both Terms of Service and Privacy Policy before proceeding.'
        : !hasReadTerms
          ? 'Please review the Terms of Service before proceeding.'
          : 'Please review the Privacy Policy before proceeding.'
      setError(msg)
      toast.warning('Review Required', msg)
      return false
    }

    if (!agreedToTerms) {
      const msg = 'Please tick the agreement checkbox to accept the Terms, Privacy Policy & DPA.'
      setError(msg)
      toast.warning('Consent Required', msg)
      return false
    }

    return true
  }

  const handleSendOtp = async (isResend = false) => {
    if (!validateForm()) return

    setError('')
    setIsSendingOtp(true)

    try {
      const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.onepathlab.com/api'
      const baseUrl = rawBaseUrl.replace(/\/$/, '')

      const response = await fetch(`${baseUrl}/auth/send-registration-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          labName: formData.labName.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.errors) {
          throw new Error(Object.values(data.errors).flat().join('\n'))
        }
        throw new Error(data.message || 'Failed to send verification code. Please check your details.')
      }

      setIsOtpSent(true)
      setResendCooldown(30)
      toast.success(
        isResend ? 'Code Resent' : 'Verification Code Sent',
        `6-digit verification code sent to ${formData.email}. Please check your inbox or spam folder.`
      )
    } catch (err: unknown) {
      console.error('Send OTP error:', err)
      const errStr = err instanceof Error && err.message
        ? err.message
        : 'Unable to send verification code. Please check your internet connection.'
      setError(errStr)
      toast.error('Verification Error', errStr)
    } finally {
      setIsSendingOtp(false)
    }
  }

  const handleFinalRegister = async () => {
    if (!validateForm()) return

    if (!otpCode.trim() || otpCode.trim().length !== 6) {
      const msg = 'Please enter the 6-digit verification code sent to your email.'
      setError(msg)
      toast.error('OTP Required', msg)
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const rawBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.onepathlab.com/api'
      const baseUrl = rawBaseUrl.replace(/\/$/, '')

      const response = await fetch(`${baseUrl}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          email: formData.email.trim().toLowerCase(),
          otp: otpCode.trim(),
          referral_code: formData.referralCode ? formData.referralCode.trim().toUpperCase() : undefined,
          plan_type: selectedPlan,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.errors) {
          throw new Error(Object.values(data.errors).flat().join('\n'))
        }
        throw new Error(data.message || 'Registration failed. Please check your details and try again.')
      }

      if (data.approved && data.access_token) {
        setIsAutoApproved(true)
        toast.success('Free Trial Activated', 'Your 7-day free trial workspace is active.')
      } else {
        setIsAutoApproved(false)
        toast.success('Registration Successful', 'Your OnePath Lab account is ready.')
      }

      setIsSuccess(true)
    } catch (err: unknown) {
      console.error('API Error Details:', err)
      const errStr = err instanceof Error && err.message
        ? err.message
        : 'Unable to connect to the server. Please check your internet connection.'
      setError(errStr)
      toast.error('Registration Error', errStr)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isOtpSent) {
      await handleSendOtp(false)
    } else {
      await handleFinalRegister()
    }
  }

  const selectedOpt = patientOptions.find((o) => o.value === formData.patientCount)

  return (
    <div className="trial-split">
      {/* Left: Registration Form */}
      <div className="trial-form-col">
        <div className="trial-form-container">
          {!isSuccess ? (
            <div>
              <div className="trial-header">
                <span className="trial-eyebrow">
                  <span className="trial-dot" aria-hidden="true" />
                  7-day evaluation workspace
                </span>
                <h1 className="trial-title">Start your 7-day free trial</h1>
                <p className="trial-subtitle">
                  Full Cloud LIS access. No credit card required and zero analyzer setup fees.
                </p>
              </div>

              {error && (
                <div role="alert" className="trial-alert">
                  <AlertCircle size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="trial-form">
                <div className="trial-grid-2">
                  <div className="trial-field">
                    <label htmlFor="trial-name" className="trial-label">Full name</label>
                    <div className="trial-input-wrap">
                      <User size={16} className="trial-input-icon" aria-hidden="true" />
                      <input
                        id="trial-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        enterKeyHint="next"
                        required
                        placeholder="Dr. Rajesh Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={isOtpSent || isSendingOtp}
                        className="trial-input"
                      />
                    </div>
                  </div>

                  <div className="trial-field">
                    <label htmlFor="trial-phone" className="trial-label">Mobile number</label>
                    <div className="trial-input-wrap">
                      <Phone size={16} className="trial-input-icon" aria-hidden="true" />
                      <input
                        id="trial-phone"
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        enterKeyHint="next"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={isOtpSent || isSendingOtp}
                        className="trial-input tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                <div className="trial-grid-2">
                  <div className="trial-field">
                    <label htmlFor="trial-email" className="trial-label">Work email address</label>
                    <div className="trial-input-wrap">
                      <Mail size={16} className="trial-input-icon" aria-hidden="true" />
                      <input
                        id="trial-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        spellCheck={false}
                        autoCapitalize="none"
                        enterKeyHint="next"
                        required
                        placeholder="lab@sharmadiagnostics.in"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={isOtpSent || isSendingOtp}
                        className="trial-input"
                      />
                    </div>
                  </div>

                  <div className="trial-field">
                    <label htmlFor="trial-password" className="trial-label">Create password</label>
                    <div className="trial-input-wrap">
                      <Lock size={16} className="trial-input-icon" aria-hidden="true" />
                      <input
                        id="trial-password"
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        autoComplete="new-password"
                        enterKeyHint="next"
                        required
                        placeholder="At least 8 characters"
                        value={formData.password}
                        disabled={isOtpSent || isSendingOtp}
                        onChange={(e) => {
                          handleChange(e)
                          setTouchedPassword(true)
                        }}
                        className={`trial-input trial-input-password ${touchedPassword && !isPasswordValid ? 'trial-input-invalid' : ''}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-pressed={showPassword}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="trial-eye-btn"
                      >
                        {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                      </button>
                    </div>

                    <div className="trial-pwd-rules" aria-live="polite">
                      <span className={`trial-pwd-chip ${hasMinLength ? 'met' : ''}`}>
                        {hasMinLength && <Check size={12} strokeWidth={2.5} aria-hidden="true" />} 8+ chars
                      </span>
                      <span className={`trial-pwd-chip ${hasMixedCase ? 'met' : ''}`}>
                        {hasMixedCase && <Check size={12} strokeWidth={2.5} aria-hidden="true" />} Upper &amp; lower
                      </span>
                      <span className={`trial-pwd-chip ${hasNumber ? 'met' : ''}`}>
                        {hasNumber && <Check size={12} strokeWidth={2.5} aria-hidden="true" />} 1+ number
                      </span>
                    </div>
                  </div>
                </div>

                <div className="trial-field">
                  <label htmlFor="trial-lab" className="trial-label">Laboratory name</label>
                  <div className="trial-input-wrap">
                    <Building2 size={16} className="trial-input-icon" aria-hidden="true" />
                    <input
                      id="trial-lab"
                      type="text"
                      name="labName"
                      autoComplete="organization"
                      enterKeyHint="next"
                      required
                      placeholder="e.g. Apex Diagnostics"
                      value={formData.labName}
                      onChange={handleChange}
                      disabled={isOtpSent || isSendingOtp}
                      className="trial-input"
                    />
                  </div>
                </div>

                <div className="trial-grid-2">
                  {/* Accessible Patient Volume Selector */}
                  <div className="trial-field" ref={dropdownRef}>
                    <label id="trial-volume-label" htmlFor="trial-volume" className="trial-label">
                      Daily patient volume
                    </label>
                    <div className="trial-dropdown-wrap">
                      <button
                        ref={volumeButtonRef}
                        id="trial-volume"
                        type="button"
                        disabled={isOtpSent || isSendingOtp}
                        aria-haspopup="listbox"
                        aria-expanded={isDropdownOpen}
                        aria-controls="trial-volume-listbox"
                        aria-labelledby="trial-volume-label trial-volume"
                        onClick={() => setIsDropdownOpen((prev) => !prev)}
                        className="trial-select-btn"
                      >
                        <Users size={16} className="trial-select-icon" aria-hidden="true" />
                        <span className="trial-select-value">{selectedOpt?.label}</span>
                        {selectedOpt && (
                          <span className={`trial-volume-tag ${selectedOpt.included ? 'included' : 'extra'}`}>
                            {selectedOpt.tag}
                          </span>
                        )}
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          style={{
                            flexShrink: 0,
                            color: 'var(--text-muted)',
                            transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 160ms ease',
                          }}
                        />
                      </button>

                      {isDropdownOpen && (
                        <ul
                          id="trial-volume-listbox"
                          role="listbox"
                          aria-labelledby="trial-volume-label"
                          className="trial-listbox"
                        >
                          {patientOptions.map((opt) => {
                            const selected = formData.patientCount === opt.value
                            return (
                              <li key={opt.value} role="none">
                                <button
                                  type="button"
                                  role="option"
                                  aria-selected={selected}
                                  onClick={() => handleDropdownSelect(opt.value)}
                                  className={`trial-option ${selected ? 'selected' : ''}`}
                                >
                                  <span>{opt.label}</span>
                                  <span className={`trial-volume-tag ${opt.included ? 'included' : 'extra'}`}>
                                    {opt.tag}
                                  </span>
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Referral Code */}
                  <div className="trial-field">
                    <div className="trial-label-row">
                      <label htmlFor="trial-referral" className="trial-label" style={{ marginBottom: 0 }}>
                        Referral code <span className="trial-optional">(optional)</span>
                      </label>
                      {formData.referralCode && (
                        <span className="trial-applied-tag">
                          <CheckCircle2 size={12} aria-hidden="true" /> Applied
                        </span>
                      )}
                    </div>
                    <div className="trial-input-wrap">
                      <Tag size={16} className="trial-input-icon" aria-hidden="true" />
                      <input
                        id="trial-referral"
                        type="text"
                        name="referralCode"
                        autoComplete="off"
                        maxLength={10}
                        placeholder="e.g. OP8K2A"
                        value={formData.referralCode}
                        disabled={isOtpSent || isSendingOtp}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, referralCode: e.target.value.toUpperCase() }))
                          setError('')
                        }}
                        className="trial-input font-mono-meta"
                        style={{ letterSpacing: '0.04em' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Explicit DPDP Act Consent Checkbox with Read Tracking */}
                <div
                  onClick={handleAgreementAreaClick}
                  className={`trial-consent-box ${isPolicyUnlocked ? 'unlocked' : ''}`}
                >
                  <div className="trial-consent-status">
                    <span className="trial-consent-heading">
                      {isPolicyUnlocked ? (
                        <>
                          <CheckCircle2 size={14} color="var(--accent-ink)" aria-hidden="true" />
                          Policies reviewed
                        </>
                      ) : (
                        <>
                          <Lock size={13} color="var(--text-muted)" aria-hidden="true" />
                          Open both policy links to unlock checkbox
                        </>
                      )}
                    </span>
                    <div className="trial-consent-badges">
                      <span className={`trial-doc-status ${hasReadTerms ? 'read' : ''}`}>
                        Terms: {hasReadTerms ? 'Reviewed' : 'Unread'}
                      </span>
                      <span className={`trial-doc-status ${hasReadPrivacy ? 'read' : ''}`}>
                        Privacy: {hasReadPrivacy ? 'Reviewed' : 'Unread'}
                      </span>
                    </div>
                  </div>

                  <label
                    htmlFor="trial-agreement"
                    className={`trial-consent-label ${!isPolicyUnlocked ? 'locked' : ''}`}
                  >
                    <input
                      id="trial-agreement"
                      type="checkbox"
                      aria-disabled={!isPolicyUnlocked}
                      checked={agreedToTerms}
                      onChange={(e) => {
                        if (!isPolicyUnlocked) {
                          e.preventDefault()
                          setShowPolicyPopup(true)
                          return
                        }
                        setAgreedToTerms(e.target.checked)
                        if (e.target.checked) {
                          setError('')
                          toast.success('Consent Accepted', 'DPDP Act Data Processing Agreement accepted.')
                        }
                      }}
                      className="trial-checkbox"
                    />
                    <span>
                      I agree to the{' '}
                      <Link
                        href="/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setHasReadTerms(true)
                          toast.info('Terms of Service', 'Document opened in a new tab and marked as reviewed.')
                        }}
                        className="trial-doc-link"
                      >
                        Terms of Service
                      </Link>
                      ,{' '}
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setHasReadPrivacy(true)
                          toast.info('Privacy Policy', 'Document opened in a new tab and marked as reviewed.')
                        }}
                        className="trial-doc-link"
                      >
                        Privacy Policy
                      </Link>
                      , and the <strong>DPDP Act Data Processing Agreement (DPA)</strong>.
                    </span>
                  </label>
                </div>

                {isOtpSent ? (
                  <div className="trial-otp-panel">
                    <div className="trial-otp-head">
                      <div>
                        <div className="trial-otp-title">
                          <Mail size={15} aria-hidden="true" /> Enter email verification code
                        </div>
                        <p className="trial-otp-note">
                          A 6-digit OTP was sent to <strong>{formData.email}</strong>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsOtpSent(false)
                          setOtpCode('')
                        }}
                        className="trial-change-btn"
                      >
                        Change
                      </button>
                    </div>

                    <div>
                      <label htmlFor="trial-otp" className="sr-only">6-digit email verification code</label>
                      <input
                        ref={otpInputRef}
                        id="trial-otp"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="000000"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="trial-otp-input tabular-nums font-mono-meta"
                      />
                      <div className="trial-otp-meta">
                        <span>Valid for 10 minutes</span>
                        {resendCooldown > 0 ? (
                          <span className="tabular-nums">Resend in {resendCooldown}s</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleSendOtp(true)}
                            disabled={isSendingOtp}
                            className="trial-resend-btn"
                          >
                            {isSendingOtp ? 'Sending...' : 'Resend code'}
                          </button>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-primary trial-submit-btn"
                    >
                      {isLoading ? (
                        <span className="trial-spinner" aria-hidden="true" />
                      ) : (
                        <>
                          <CheckCircle2 size={17} aria-hidden="true" />
                          Verify &amp; activate 7-day free trial
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={isSendingOtp}
                    className="btn-primary trial-submit-btn"
                  >
                    {isSendingOtp ? (
                      <span className="trial-spinner" aria-hidden="true" />
                    ) : (
                      <>
                        Start 7-day free trial
                        <ArrowRight size={17} aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </form>
            </div>
          ) : (
            <div className="trial-success-card">
              <div className="trial-success-icon">
                <CheckCircle2 size={28} color="var(--accent-ink)" aria-hidden="true" />
              </div>
              <h2 className="trial-success-title">
                {isAutoApproved ? 'Your 7-day free trial is live' : 'Registration complete'}
              </h2>
              <p className="trial-success-desc">
                Welcome, <strong>{formData.name.split(' ')[0]}</strong>. Your workspace for{' '}
                <strong>{formData.labName}</strong> has been created.
              </p>

              <div className="trial-success-box">
                <div className="trial-success-box-title">
                  <Check size={15} strokeWidth={2.5} aria-hidden="true" /> Immediate workstation access active
                </div>
                <p>
                  Sign in to your OnePath LIS dashboard using your email <strong>{formData.email}</strong> and the password you created.
                </p>
              </div>

              <a
                href={`https://lis.onepathlab.com/login?email=${encodeURIComponent(formData.email)}`}
                className="btn-primary trial-submit-btn"
                style={{ textDecoration: 'none' }}
              >
                Open OnePath LIS login <ArrowRight size={16} aria-hidden="true" />
              </a>

              <p className="trial-support-line tabular-nums">
                Need onboarding help? Call{' '}
                <a href="tel:+919045757272" className="trial-doc-link">+91 90457 57272</a>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right: Clinical Context Panel */}
      <aside className="trial-info-col" aria-label="Trial workspace highlights">
        <div className="trial-info-inner">
          <div className="trial-info-badge">
            <span className="trial-dot" aria-hidden="true" />
            Onboarding included
          </div>
          <h2 className="trial-info-heading">
            Built for daily pathology operations from day one.
          </h2>
          <p className="trial-info-lead">
            Evaluate every LIS workflow across accessioning, interfacing, doctor verification, and patient WhatsApp dispatch for 7 days at zero cost.
          </p>

          <ul className="trial-info-list">
            <li>
              <div className="trial-info-icon">
                <Activity size={18} color="#4cd4c7" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <h3>Bi-directional analyzer interfacing</h3>
                <p>Connect Cell Counters and Biochemistry analyzers over ASTM / HL7 during onboarding.</p>
              </div>
            </li>
            <li>
              <div className="trial-info-icon">
                <ShieldCheck size={18} color="#4cd4c7" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <h3>ABDM M1 &amp; DPDP Act compliant</h3>
                <p>ABHA health record creation, pathologist digital sign-offs, and dynamic QR verification.</p>
              </div>
            </li>
            <li>
              <div className="trial-info-icon">
                <Users size={18} color="#4cd4c7" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <div>
                <h3>Unlimited staff &amp; B2B partner roles</h3>
                <p>Dedicated queues for technicians, signing pathologists, reception counters, and phlebotomists.</p>
              </div>
            </li>
          </ul>

          <div className="trial-info-footer tabular-nums">
            <span>Direct onboarding desk:</span>
            <a href="tel:+919045757272">+91 90457 57272</a>
            <span aria-hidden="true">·</span>
            <a href="mailto:support@onepathlab.com">support@onepathlab.com</a>
          </div>
        </div>
      </aside>

      <style>{`
        .trial-split {
          display: flex;
          flex: 1;
          min-height: calc(100vh - var(--nav-height));
        }

        .trial-form-col {
          flex: 1.3;
          padding: 40px clamp(16px, 2.5vw, 40px) 64px;
          display: flex;
          justify-content: center;
          align-items: flex-start;
        }

        .trial-form-container {
          width: 100%;
          max-width: 760px;
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: 10px;
          padding: 36px 40px;
        }

        .trial-header {
          margin-bottom: 24px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--border-subtle);
        }

        .trial-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--accent-ink);
          margin-bottom: 10px;
        }

        .trial-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }

        .trial-title {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 600;
          color: var(--text-primary);
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin: 0 0 8px;
        }

        .trial-subtitle {
          margin: 0;
          color: var(--text-secondary);
          font-size: 0.9375rem;
          line-height: 1.55;
        }

        .trial-alert {
          padding: 12px 14px;
          background: #fef2f2;
          color: #991b1b;
          border: 1px solid #fecaca;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 0.875rem;
          line-height: 1.5;
          white-space: pre-line;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .trial-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .trial-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }

        .trial-field {
          display: flex;
          flex-direction: column;
        }

        .trial-label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
        }

        .trial-label {
          display: block;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 6px;
        }

        .trial-optional {
          font-weight: 400;
          color: var(--text-muted);
        }

        .trial-applied-tag {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-ink);
        }

        .trial-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .trial-input-icon {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
          pointer-events: none;
        }

        .trial-input {
          width: 100%;
          min-height: 44px;
          padding: 10px 12px 10px 38px;
          border-radius: 8px;
          border: 1px solid var(--border-strong);
          font-size: 0.9375rem;
          color: var(--text-primary);
          background: var(--bg-surface);
          transition: border-color 140ms ease, background-color 140ms ease;
        }

        .trial-input::placeholder {
          color: var(--text-muted);
          text-transform: none;
          letter-spacing: normal;
        }

        .trial-input:focus {
          outline: 2px solid var(--brand-navy);
          outline-offset: -1px;
          border-color: var(--brand-navy);
        }

        .trial-input:disabled {
          background: var(--bg-raised);
          color: var(--text-secondary);
          cursor: not-allowed;
        }

        .trial-input-password {
          padding-right: 42px;
        }

        .trial-input-invalid {
          border-color: #dc2626;
        }

        .trial-eye-btn {
          position: absolute;
          right: 6px;
          width: 34px;
          height: 34px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          border-radius: 6px;
          color: var(--text-muted);
          cursor: pointer;
        }

        .trial-eye-btn:hover {
          color: var(--text-primary);
          background: var(--bg-raised);
        }

        .trial-pwd-rules {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 8px;
        }

        .trial-pwd-chip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.75rem;
          font-weight: 500;
          padding: 2px 8px;
          border-radius: 4px;
          border: 1px solid var(--border-subtle);
          background: var(--bg-page);
          color: var(--text-muted);
        }

        .trial-pwd-chip.met {
          background: #e6f6f4;
          border-color: #b7e4df;
          color: var(--accent-ink);
        }

        .trial-dropdown-wrap {
          position: relative;
        }

        .trial-select-btn {
          width: 100%;
          min-height: 44px;
          padding: 8px 12px;
          border-radius: 8px;
          border: 1px solid var(--border-strong);
          background: var(--bg-surface);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 0.875rem;
          text-align: left;
        }

        .trial-select-btn:disabled {
          background: var(--bg-raised);
          cursor: not-allowed;
        }

        .trial-select-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .trial-select-value {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .trial-volume-tag {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .trial-volume-tag.included {
          background: #e6f6f4;
          color: var(--accent-ink);
        }

        .trial-volume-tag.extra {
          background: #fef3c7;
          color: #92400e;
        }

        .trial-listbox {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          margin: 0;
          padding: 4px;
          list-style: none;
          background: var(--bg-surface);
          border: 1px solid var(--border-strong);
          border-radius: 8px;
          box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.14);
          z-index: 25;
        }

        .trial-option {
          width: 100%;
          padding: 9px 10px;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: var(--text-primary);
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          cursor: pointer;
          text-align: left;
        }

        .trial-option:hover,
        .trial-option.selected {
          background: var(--bg-raised);
        }

        .trial-fieldset {
          border: none;
          padding: 0;
          margin: 2px 0 0;
        }

        .trial-consent-box {
          padding: 14px 16px;
          border-radius: 8px;
          border: 1px solid var(--border-strong);
          background: var(--bg-page);
          cursor: pointer;
        }

        .trial-consent-box.unlocked {
          background: #f4faf9;
          border-color: #a9dbd5;
          cursor: default;
        }

        .trial-consent-status {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 10px;
          font-size: 0.75rem;
        }

        .trial-consent-heading {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .trial-consent-badges {
          display: flex;
          gap: 6px;
        }

        .trial-doc-status {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 4px;
          background: #f1f5f9;
          color: var(--text-muted);
          border: 1px solid var(--border-subtle);
        }

        .trial-doc-status.read {
          background: #e6f6f4;
          border-color: #b7e4df;
          color: var(--accent-ink);
        }

        .trial-consent-label {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.8125rem;
          line-height: 1.5;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .trial-consent-label.locked {
          cursor: not-allowed;
        }

        .trial-checkbox {
          margin-top: 2px;
          width: 17px;
          height: 17px;
          accent-color: var(--brand-navy);
          flex-shrink: 0;
        }

        .trial-doc-link {
          color: var(--brand-navy);
          font-weight: 600;
          text-decoration: underline;
          text-underline-offset: 2px;
        }

        .trial-otp-panel {
          padding: 18px;
          border: 1.5px solid var(--brand-navy);
          border-radius: 8px;
          background: var(--bg-page);
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .trial-otp-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .trial-otp-title {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--brand-navy);
        }

        .trial-otp-note {
          margin: 4px 0 0;
          font-size: 0.8125rem;
          color: var(--text-secondary);
        }

        .trial-change-btn {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--brand-navy);
          background: var(--bg-surface);
          border: 1px solid var(--border-strong);
          border-radius: 6px;
          padding: 4px 10px;
          cursor: pointer;
        }

        .trial-otp-input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 8px;
          border: 1px solid var(--border-strong);
          font-size: 1.375rem;
          font-weight: 600;
          letter-spacing: 0.35em;
          text-align: center;
          background: var(--bg-surface);
          color: var(--text-primary);
        }

        .trial-otp-input:focus {
          outline: 2px solid var(--brand-navy);
          outline-offset: -1px;
        }

        .trial-otp-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 8px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .trial-resend-btn {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--brand-navy);
          background: none;
          border: none;
          cursor: pointer;
          text-decoration: underline;
          padding: 0;
        }

        .trial-submit-btn {
          width: 100%;
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .trial-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid rgba(255, 255, 255, 0.35);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: trialSpin 0.8s linear infinite;
          display: inline-block;
        }

        @keyframes trialSpin {
          to { transform: rotate(360deg); }
        }

        .trial-login-prompt {
          margin: 2px 0 0;
          text-align: center;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .trial-success-card {
          text-align: center;
          padding: 16px 8px;
        }

        .trial-success-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #e6f6f4;
          border: 1px solid #b7e4df;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 18px;
        }

        .trial-success-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin: 0 0 10px;
          letter-spacing: -0.02em;
        }

        .trial-success-desc {
          font-size: 0.9375rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0 auto 20px;
          max-width: 420px;
        }

        .trial-success-box {
          text-align: left;
          background: var(--bg-page);
          border: 1px solid #b7e4df;
          border-radius: 8px;
          padding: 16px;
          margin-bottom: 20px;
        }

        .trial-success-box-title {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--accent-ink);
          margin-bottom: 6px;
        }

        .trial-success-box p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .trial-support-line {
          margin: 16px 0 0;
          font-size: 0.8125rem;
          color: var(--text-muted);
        }

        .trial-info-col {
          flex: 0.9;
          background: var(--bg-ink);
          color: var(--text-on-dark);
          padding: 48px clamp(24px, 3vw, 56px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-left: 1px solid var(--border-ink);
        }

        .trial-info-inner {
          max-width: 540px;
          margin: 0 auto;
        }

        .trial-info-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
          font-weight: 500;
          color: #4cd4c7;
          margin-bottom: 16px;
        }

        .trial-info-heading {
          font-size: clamp(1.625rem, 2.8vw, 2.25rem);
          font-weight: 600;
          color: #ffffff;
          letter-spacing: -0.025em;
          line-height: 1.15;
          margin: 0 0 14px;
        }

        .trial-info-lead {
          margin: 0 0 32px;
          color: var(--text-on-dark-muted);
          font-size: 0.9375rem;
          line-height: 1.65;
        }

        .trial-info-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 20px;
          border-top: 1px solid var(--border-ink);
          padding-top: 24px;
        }

        .trial-info-list li {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .trial-info-icon {
          width: 38px;
          height: 38px;
          border-radius: 8px;
          background: var(--bg-ink-card);
          border: 1px solid var(--border-ink);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .trial-info-list h3 {
          margin: 0 0 4px;
          font-size: 0.9375rem;
          font-weight: 600;
          color: #ffffff;
        }

        .trial-info-list p {
          margin: 0;
          font-size: 0.875rem;
          color: var(--text-on-dark-muted);
          line-height: 1.5;
        }

        .trial-info-footer {
          margin-top: 32px;
          padding-top: 20px;
          border-top: 1px solid var(--border-ink);
          font-size: 0.8125rem;
          color: var(--text-on-dark-muted);
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .trial-info-footer a {
          color: #ffffff;
          text-decoration: none;
          font-weight: 500;
        }

        .trial-info-footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 960px) {
          .trial-split {
            flex-direction: column;
          }
          .trial-info-col {
            display: none;
          }
          .trial-form-col {
            padding: 24px 16px 48px;
          }
          .trial-form-container {
            padding: 24px 18px;
          }
        }

        @media (max-width: 600px) {
          .trial-grid-2 {
            grid-template-columns: 1fr;
          }
        }

        .trial-policy-backdrop {
          position: fixed;
          inset: 0;
          z-index: 120;
          background: rgba(11, 21, 34, 0.56);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .trial-policy-modal {
          width: 100%;
          max-width: 440px;
          background: var(--bg-surface);
          border: 1px solid var(--border-strong);
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 20px 50px rgba(11, 21, 34, 0.22);
        }

        .trial-policy-modal-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 10px;
        }

        .trial-policy-modal-title {
          margin: 0;
          font-size: 1.0625rem;
          font-weight: 600;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .trial-policy-modal-close {
          background: transparent;
          border: none;
          padding: 4px;
          color: var(--text-muted);
          cursor: pointer;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .trial-policy-modal-close:hover {
          background: var(--bg-raised);
          color: var(--text-primary);
        }

        .trial-policy-modal-desc {
          margin: 0 0 16px;
          font-size: 0.875rem;
          line-height: 1.55;
          color: var(--text-secondary);
        }

        .trial-policy-modal-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 18px;
        }

        .trial-policy-modal-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid var(--border-hairline);
          background: var(--bg-page);
        }

        .trial-policy-modal-name {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .trial-policy-modal-link {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--brand-navy);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .trial-policy-modal-link:hover {
          text-decoration: underline;
        }

        .trial-policy-modal-done {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--accent-ink);
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
      `}</style>

      {showPolicyPopup && (
        <div
          className="trial-policy-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-policy-modal-title"
          onClick={() => setShowPolicyPopup(false)}
        >
          <div className="trial-policy-modal" onClick={(e) => e.stopPropagation()}>
            <div className="trial-policy-modal-head">
              <h3 id="trial-policy-modal-title" className="trial-policy-modal-title">
                <Lock size={17} color="var(--brand-navy)" aria-hidden="true" />
                <span>Read Privacy Policy &amp; Terms first</span>
              </h3>
              <button
                type="button"
                aria-label="Close popup"
                className="trial-policy-modal-close"
                onClick={() => setShowPolicyPopup(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="trial-policy-modal-desc">
              Before ticking &ldquo;I agree&rdquo;, please open and read both our Terms of Service and Privacy Policy. Once both are reviewed, the checkbox will unlock automatically.
            </p>

            <div className="trial-policy-modal-list">
              <div className="trial-policy-modal-row">
                <span className="trial-policy-modal-name">Terms of Service</span>
                {hasReadTerms ? (
                  <span className="trial-policy-modal-done">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    Reviewed
                  </span>
                ) : (
                  <Link
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setHasReadTerms(true)
                      if (hasReadPrivacy) {
                        setShowPolicyPopup(false)
                      }
                    }}
                    className="trial-policy-modal-link"
                  >
                    Read Terms <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="trial-policy-modal-row">
                <span className="trial-policy-modal-name">Privacy Policy</span>
                {hasReadPrivacy ? (
                  <span className="trial-policy-modal-done">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    Reviewed
                  </span>
                ) : (
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setHasReadPrivacy(true)
                      if (hasReadTerms) {
                        setShowPolicyPopup(false)
                      }
                    }}
                    className="trial-policy-modal-link"
                  >
                    Read Privacy Policy <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => setShowPolicyPopup(false)}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
