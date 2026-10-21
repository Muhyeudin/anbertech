"use client";

import { motion } from "framer-motion";
import { Bot, FileText, Mail, Database, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const messages = [
  { from: "user", text: "Invoice INV-2041 from Northwind arrived. Does it match PO-7781?" },
  { from: "agent", text: "Matched. 12 line items, totals within 0.2%. Posted to the ERP and filed with the PO." },
  { from: "user", text: "Anything unusual this month?" },
  { from: "agent", text: "Two invoices above the approval limit. I've routed them to Sara for sign-off." },
];

const flow = [
  { icon: Mail, label: "Email received" },
  { icon: FileText, label: "Document extracted" },
  { icon: Database, label: "Checked against ERP" },
  { icon: CheckCircle2, label: "Posted and logged" },
];

/** Animated mock of an AI agent conversation and the automation behind it. */
export function AiShowcase() {
  return (
    <section className="relative isolate overflow-hidden border-y border-border bg-surface/40 py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dots opacity-30" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            as="h2"
            align="left"
            eyebrow="AI in production"
            title="Agents that read, decide and act, with a full audit trail"
            description="Our AI systems don't just answer questions. They finish the work: extracting data, checking it against your records, and escalating the exceptions to a person."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild variant="gradient">
              <Link href="/ai-solutions">Explore AI solutions</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/services/ai-automation">See automation services →</Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass relative rounded-3xl p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-border pb-4">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary/20 text-primary-text">
                <Bot aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">Finance agent</p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                  Online · Sample conversation
                </p>
              </div>
            </div>

            <ol className="space-y-3" aria-label="Sample agent conversation">
              {messages.map((message, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.45, duration: 0.45 }}
                  className={message.from === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <p
                    className={
                      message.from === "user"
                        ? "max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                        : "max-w-[85%] rounded-2xl rounded-bl-sm bg-elevated px-4 py-2.5 text-sm text-foreground"
                    }
                  >
                    {message.text}
                  </p>
                </motion.li>
              ))}
            </ol>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {flow.map(({ icon: Icon, label }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.6 + index * 0.25 }}
                  className="rounded-xl border border-border bg-background/60 p-3 text-center"
                >
                  <Icon aria-hidden="true" className="mx-auto mb-2 size-5 text-secondary-text" />
                  <p className="text-xs text-muted-foreground">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
