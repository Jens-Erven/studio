"use client"

import * as React from "react"
import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  Loader2Icon,
  SendIcon,
} from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Textarea } from "@workspace/ui/components/textarea"

const experienceOptions = [
  { value: "0-1", label: "Minder dan 1 jaar" },
  { value: "1-3", label: "1 – 3 jaar" },
  { value: "3-5", label: "3 – 5 jaar" },
  { value: "5-10", label: "5 – 10 jaar" },
  { value: "10+", label: "10+ jaar" },
] as const

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, "Vul je volledige naam in.")
    .max(80, "Gebruik maximaal 80 tekens."),
  email: z.string().email("Dit lijkt geen geldig e-mailadres."),
  phone: z
    .string()
    .max(30)
    .optional()
    .or(z.literal("")),
  experience: z.enum(["0-1", "1-3", "3-5", "5-10", "10+"], {
    message: "Kies de best passende optie.",
  }),
  coverNote: z
    .string()
    .min(20, "Een korte motivatie volstaat — minimaal 20 tekens.")
    .max(2000, "Gebruik maximaal 2000 tekens."),
  portfolioUrl: z
    .string()
    .url("Gebruik een volledige URL zoals https://...")
    .optional()
    .or(z.literal("")),
  consent: z.boolean().refine((value) => value === true, {
    message: "We hebben je toestemming nodig om je sollicitatie te verwerken.",
  }),
})

type FormValues = z.infer<typeof formSchema>

type ApplyFormProps = {
  slug: string
  title: string
}

export function ApplyForm({ slug, title }: ApplyFormProps) {
  const [submitted, setSubmitted] = React.useState(false)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      experience: undefined,
      coverNote: "",
      portfolioUrl: "",
      consent: false,
    },
  })

  async function onSubmit(values: FormValues) {
    await new Promise((resolve) => setTimeout(resolve, 600))

    const payload = {
      role: { slug, title },
      submittedAt: new Date().toISOString(),
      ...values,
    }

    if (typeof window !== "undefined") {
      console.info("[gilles-technics] application submitted", payload)
    }

    toast.success("Sollicitatie verzonden", {
      description: `Bedankt ${values.fullName.split(" ")[0]} — we nemen binnen 5 werkdagen contact op.`,
    })

    form.reset()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border bg-card p-8 ring-1 ring-foreground/5 sm:p-10">
        <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/20">
          <CheckCircle2Icon className="size-6" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">
          Bedankt, we hebben je sollicitatie goed ontvangen.
        </h2>
        <p className="mt-3 text-base text-muted-foreground">
          Je sollicitatie voor <span className="font-medium text-foreground">{title}</span>{" "}
          is verzonden. We lezen elke sollicitatie persoonlijk. Je mag binnen vijf
          werkdagen een antwoord verwachten.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/#careers">
              <ArrowLeftIcon data-icon="inline-start" />
              Terug naar vacatures
            </Link>
          </Button>
          <Button
            variant="ghost"
            onClick={() => setSubmitted(false)}
          >
            Verstuur nog een sollicitatie
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border bg-card p-6 ring-1 ring-foreground/5 sm:p-8">
      <h2 className="text-xl font-semibold tracking-tight">Je sollicitatie</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Velden met <span className="text-destructive">*</span> zijn verplicht.
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="mt-6 space-y-5"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Volledige naam <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Jan Jansen"
                      autoComplete="name"
                      className="h-10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    E-mail <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="jij@voorbeeld.be"
                      autoComplete="email"
                      className="h-10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telefoon</FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="+32 …"
                      autoComplete="tel"
                      className="h-10"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="experience"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Jaren ervaring <span className="text-destructive">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="h-10 w-full">
                        <SelectValue placeholder="Kies een categorie" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {experienceOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="portfolioUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Portfolio of LinkedIn</FormLabel>
                <FormControl>
                  <Input
                    type="url"
                    placeholder="https://www.linkedin.com/in/…"
                    autoComplete="url"
                    className="h-10"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Optioneel, maar handig als je een profiel of portfolio kan delen.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="coverNote"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Korte motivatie <span className="text-destructive">*</span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    rows={6}
                    placeholder="Vertel kort waarom deze functie bij je past en waar je recent aan gewerkt hebt."
                    className="min-h-32"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="consent"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-3">
                  <input
                    id="consent"
                    type="checkbox"
                    checked={field.value}
                    onChange={(event) => field.onChange(event.target.checked)}
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                    className="mt-1 size-4 rounded border-input accent-primary"
                  />
                  <label htmlFor="consent" className="text-sm text-muted-foreground">
                    Ik ga ermee akkoord dat Gilles Technics de gegevens in dit
                    formulier bewaart en verwerkt om mijn sollicitatie te beoordelen.
                    Ik kan op elk moment vragen om mijn gegevens te verwijderen.
                  </label>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col-reverse items-stretch gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <Button asChild variant="ghost" type="button">
              <Link href="/#careers">
                <ArrowLeftIcon data-icon="inline-start" />
                Terug naar vacatures
              </Link>
            </Button>
            <Button
              type="submit"
              size="lg"
              className="h-11 px-5"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <>
                  <Loader2Icon
                    data-icon="inline-start"
                    className="animate-spin"
                  />
                  Verzenden...
                </>
              ) : (
                <>
                  <SendIcon data-icon="inline-start" />
                  Sollicitatie verzenden
                </>
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
