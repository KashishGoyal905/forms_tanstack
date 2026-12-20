import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  SunMoon,
} from 'lucide-react'
import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PasswordInput } from '@/components/ui/password-input'
import { cn } from '@/lib/utils'
import { formSchema, type FormDataType } from '@/schemas/FormSchema'

const PASSWORD_RULES = [
  { id: 'length', label: '8+ chars', test: (v: string) => v.length >= 8 },
  { id: 'upper', label: 'A–Z', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lower', label: 'a–z', test: (v: string) => /[a-z]/.test(v) },
  { id: 'number', label: '0–9', test: (v: string) => /[0-9]/.test(v) },
] as const

const STRENGTH_BAR_STYLES = [
  'bg-muted',
  'bg-destructive/80',
  'bg-amber-500/90',
  'bg-sky-500/90',
  'bg-emerald-500',
] as const

const STRENGTH_LABELS = ['', 'Weak', 'Fair', 'Good', 'Strong'] as const

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Type-safe validation',
    description: 'Strict Zod schemas paired with React Hook Form resolvers.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Accessible by default',
    description: 'Proper labels, ARIA live errors, and browser autofill hints.',
  },
  {
    icon: SunMoon,
    title: 'Adaptive theming',
    description: 'Light, Dark, and System modes powered by next-themes.',
  },
] as const

function BrandMark() {
  return (
    <div className="flex items-center gap-2 text-sm font-medium tracking-tight text-foreground">
      <span className="flex size-6 items-center justify-center rounded-md border border-border bg-card shadow-xs">
        <span className="size-2 rounded-full bg-foreground" />
      </span>
      <span>FormKit</span>
    </div>
  )
}

function App() {
  const [submittedAccount, setSubmittedAccount] = useState<{
    name: string
    email: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
    setError,
  } = useForm<FormDataType>({
    resolver: zodResolver(formSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const passwordValue = useWatch({ control, name: 'password', defaultValue: '' })
  const confirmPasswordValue = useWatch({
    control,
    name: 'confirmPassword',
    defaultValue: '',
  })

  const passedRules = PASSWORD_RULES.filter((rule) => rule.test(passwordValue))
  const strength = passwordValue.length === 0 ? 0 : passedRules.length
  const passwordsMatch =
    confirmPasswordValue.length > 0 && confirmPasswordValue === passwordValue

  async function onSubmit(data: FormDataType) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1400))

      if (data.email.toLowerCase() === 'test@ex.com') {
        setError('email', {
          type: 'server',
          message: 'This email is already registered.',
        })
        return
      }

      console.log('Form submitted:', { name: data.name, email: data.email })
      setSubmittedAccount({ name: data.name, email: data.email })
      reset()
    } catch (error) {
      console.error('Error submitting form:', error)
      setError('root', {
        type: 'server',
        message: 'Something went wrong. Please try again.',
      })
    }
  }

  return (
    <div className="grid min-h-svh bg-background text-foreground lg:grid-cols-2">
      {/* Left Editorial Panel (Desktop) */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-muted/40 p-10 lg:flex xl:p-14 dark:bg-card/40">
        <div
          aria-hidden="true"
          className="ambient-grid pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-linear-to-br from-foreground/[0.07] to-transparent blur-3xl dark:from-foreground/[0.09]"
        />

        <div className="relative z-10">
          <BrandMark />
        </div>

        <div className="relative z-10 max-w-md space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              Account Setup
            </p>
            <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight text-balance xl:text-4xl">
              Clean forms, built for production.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A minimal registration flow with real-time password feedback,
              predictable validation, and crisp keyboard UX.
            </p>
          </div>

          <ul className="space-y-4">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/80 text-foreground shadow-xs">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium leading-tight">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-muted-foreground">
          React Hook Form &middot; Zod &middot; Tailwind CSS
        </p>
      </aside>

      {/* Right Form Canvas */}
      <div className="relative flex flex-col">
        <header className="flex items-center justify-between px-5 py-4 sm:px-8 lg:justify-end">
          <div className="lg:hidden">
            <BrandMark />
          </div>
          <ThemeToggle />
        </header>

        <main className="flex flex-1 items-center justify-center px-5 pb-14 sm:px-8">
          <div className="w-full max-w-[380px]">
            {submittedAccount ? (
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-6" aria-hidden="true" />
                </div>

                <h1 className="text-2xl font-semibold tracking-tight">
                  You&apos;re all set, {submittedAccount.name.split(' ')[0]}
                </h1>
                <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                  Your account has been created for{' '}
                  <span className="font-medium text-foreground">
                    {submittedAccount.email}
                  </span>
                  .
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => setSubmittedAccount(null)}
                  className="mt-7 w-full"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Create another account
                </Button>
              </div>
            ) : (
              <div>
                <div className="mb-7 space-y-1.5">
                  <h1 className="text-2xl font-semibold tracking-tight">
                    Create an account
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    Enter your details below to get started.
                  </p>
                </div>

                {errors.root && (
                  <div
                    role="alert"
                    className="mb-5 flex items-start gap-2.5 rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
                  >
                    <AlertCircle
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <p>{errors.root.message}</p>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Jane Doe"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      {...register('name')}
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'email-error' : undefined
                      }
                      {...register('email')}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      {strength > 0 && (
                        <span
                          className={cn(
                            'text-[11px] font-medium transition-colors',
                            strength === 4
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : strength === 3
                                ? 'text-sky-600 dark:text-sky-400'
                                : strength === 2
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-destructive'
                          )}
                        >
                          {STRENGTH_LABELS[strength]}
                        </span>
                      )}
                    </div>

                    <PasswordInput
                      id="password"
                      placeholder="Create a password"
                      autoComplete="new-password"
                      aria-invalid={Boolean(errors.password)}
                      aria-describedby={
                        errors.password ? 'password-error' : 'password-rules'
                      }
                      {...register('password')}
                    />

                    {/* 4-segment strength meter */}
                    <div
                      aria-hidden="true"
                      className="mt-1 grid grid-cols-4 gap-1.5"
                    >
                      {PASSWORD_RULES.map((rule, index) => (
                        <span
                          key={rule.id}
                          className={cn(
                            'h-1 rounded-full transition-colors duration-200',
                            index < strength
                              ? STRENGTH_BAR_STYLES[strength]
                              : 'bg-muted'
                          )}
                        />
                      ))}
                    </div>

                    {/* Live requirement pills */}
                    <ul
                      id="password-rules"
                      aria-label="Password requirements"
                      className="mt-1 flex flex-wrap gap-1.5"
                    >
                      {PASSWORD_RULES.map((rule) => {
                        const met = rule.test(passwordValue)
                        return (
                          <li
                            key={rule.id}
                            className={cn(
                              'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors duration-200',
                              met
                                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                : 'border-border/80 bg-muted/40 text-muted-foreground'
                            )}
                          >
                            {met && (
                              <Check className="size-3" aria-hidden="true" />
                            )}
                            {rule.label}
                          </li>
                        )
                      })}
                    </ul>

                    {errors.password && (
                      <p
                        id="password-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="confirmPassword">Confirm password</Label>
                      {passwordsMatch && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                          <Check className="size-3" aria-hidden="true" />
                          Matches
                        </span>
                      )}
                    </div>
                    <PasswordInput
                      id="confirmPassword"
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                      aria-invalid={Boolean(errors.confirmPassword)}
                      aria-describedby={
                        errors.confirmPassword
                          ? 'confirm-password-error'
                          : undefined
                      }
                      {...register('confirmPassword')}
                    />
                    {errors.confirmPassword && (
                      <p
                        id="confirm-password-error"
                        role="alert"
                        className="text-xs text-destructive"
                      >
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="mt-2 w-full"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                        Creating account...
                      </>
                    ) : (
                      <>
                        Create account
                        <ArrowRight
                          className="size-4 transition-transform group-hover/button:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
