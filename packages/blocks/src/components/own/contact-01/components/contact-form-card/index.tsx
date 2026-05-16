import { Button } from "@workspace/ui/components/button"
import { CardContent } from "@workspace/ui/components/card"

import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Textarea } from "@workspace/ui/components/textarea"
import { ElevatedCard } from "../../../../shared/elevated-card"

import type { ContactFormCardProps } from "./types"

export function ContactFormCard({ form }: ContactFormCardProps) {
  return (
    <ElevatedCard hoverAnimation={false} className="gap-0 py-0">
      <CardContent className="relative space-y-5 p-5 sm:p-6">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight text-foreground">{form.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{form.description}</p>
        </div>

        <form className="space-y-4" action="#">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="contact-name">{form.nameLabel}</Label>
              <Input id="contact-name" name="name" placeholder={form.namePlaceholder} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">{form.emailLabel}</Label>
              <Input id="contact-email" name="email" type="email" placeholder={form.emailPlaceholder} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-subject">{form.subjectLabel}</Label>
            <Input id="contact-subject" name="subject" placeholder={form.subjectPlaceholder} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-message">{form.messageLabel}</Label>
            <Textarea
              id="contact-message"
              name="message"
              placeholder={form.messagePlaceholder}
              className="min-h-28 resize-y"
            />
          </div>

          <Button type="submit" className="w-full">
            {form.submitLabel}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground">
          {form.privacyText}{" "}
          <a href={form.privacyLinkHref} className="font-medium text-primary hover:underline">
            {form.privacyLinkLabel}
          </a>
        </p>
      </CardContent>
    </ElevatedCard>
  )
}

export type { ContactFormCardProps } from "./types"
