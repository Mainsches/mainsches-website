"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ServicesEnquiryDialog } from "@/components/services/ServicesEnquiryDialog";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import {
  assess,
  commercialToServiceInterest,
  EMPTY_SELECTIONS,
  QUESTIONS,
  select,
  toAnswers,
  type Application,
  type AssessmentResult,
  type Selections,
} from "@/lib/localAi/assessment";
import type { AssessmentContent } from "@/lib/localAi/content/types";
import { localePath } from "@/lib/routes";
import type { ServiceInterest } from "@/lib/services/schema";

const MAX_EXAMPLES = 3;
const hubLinkClass =
  "text-sm font-semibold text-gold-soft transition-colors duration-200 hover:text-gold";

type PageDict = Dictionary["servicesPage"];

export function Assessment({
  dict,
  locale,
  servicesPage,
  productHref,
}: {
  dict: AssessmentContent;
  locale: Locale;
  servicesPage: PageDict;
  productHref: string;
}) {
  const id = useId();
  const [selections, setSelections] = useState<Selections>(EMPTY_SELECTIONS);
  const [step, setStep] = useState(0);
  const [missing, setMissing] = useState(false);
  const [interest, setInterest] = useState<ServiceInterest | "">("");
  const [selectedServiceTitle, setSelectedServiceTitle] = useState("");
  const [formSessionKey, setFormSessionKey] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const enquiryTriggerRef = useRef<HTMLElement | null>(null);
  const navigated = useRef(false);

  const answers = step === QUESTIONS.length ? toAnswers(selections) : null;
  const result = answers ? assess(answers) : null;

  const handleDialogClosed = useCallback(() => {
    if (enquiryTriggerRef.current instanceof HTMLElement) {
      enquiryTriggerRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!navigated.current) return;
    navigated.current = false;
    headingRef.current?.focus({ preventScroll: true });
    const panel = panelRef.current;
    if (panel && panel.getBoundingClientRect().top < 72) {
      panel.scrollIntoView({ block: "start" });
    }
  }, [step]);

  function goTo(next: number) {
    navigated.current = true;
    setMissing(false);
    setStep(next);
  }

  function restart() {
    setSelections(EMPTY_SELECTIONS);
    goTo(0);
  }

  function openEnquiry(
    service: ServiceInterest,
    title: string,
    trigger: HTMLButtonElement,
  ) {
    enquiryTriggerRef.current = trigger;
    setInterest(service);
    setSelectedServiceTitle(title);
    setFormSessionKey((key) => key + 1);
  }

  const question = QUESTIONS[step];
  const total = QUESTIONS.length;
  const exploringSelected = selections.applications.includes("exploring");

  return (
    <div
      ref={panelRef}
      className="scroll-mt-20 overflow-hidden rounded-panel border border-line-strong bg-raised"
    >
      <p role="status" className="sr-only">
        {result
          ? dict.result.announcement.replace(
              "{result}",
              dict.result.headlines[result.headlineKey],
            )
          : ""}
      </p>

      <ServicesEnquiryDialog
        page={servicesPage}
        locale={locale}
        interest={interest}
        onInterestChange={setInterest}
        selectedServiceTitle={selectedServiceTitle}
        formSessionKey={formSessionKey}
        onClosed={handleDialogClosed}
      />

      {question ? (
        <div className="grid lg:grid-cols-[16rem_1fr]">
          <StepOverview dict={dict} step={step} />
          <div className="flex min-h-[30rem] flex-col p-5 sm:p-8 lg:p-10">
            <p className="text-sm text-ink-soft">
              {dict.progress
                .replace("{current}", String(step + 1))
                .replace("{total}", String(total))}
            </p>
            <div
              aria-hidden="true"
              className="mt-3 grid grid-cols-6 gap-1.5 lg:hidden"
            >
              {QUESTIONS.map((item, index) => (
                <span
                  key={item.id}
                  className={`h-0.5 ${index <= step ? "bg-gold" : "bg-line-strong"}`}
                />
              ))}
            </div>

            <div
              key={question.id}
              role={question.multiple ? "group" : "radiogroup"}
              aria-labelledby={`${id}-question`}
              aria-describedby={`${id}-hint${missing ? ` ${id}-missing` : ""}`}
              className="mt-5 animate-console-in lg:mt-3"
            >
              <h3
                ref={headingRef}
                id={`${id}-question`}
                tabIndex={-1}
                className="font-display text-2xl font-medium tracking-tight text-balance text-ink outline-none sm:text-3xl"
              >
                {dict.questions[question.id].question}
              </h3>
              <p id={`${id}-hint`} className="mt-2 text-sm text-ink-soft">
                {question.id === "applications" && exploringSelected
                  ? dict.exploringExclusiveHint
                  : question.multiple
                    ? dict.multipleHint
                    : dict.singleHint}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {question.options.map((option) => (
                  <Option
                    key={option}
                    name={`${id}-${question.id}`}
                    multiple={question.multiple}
                    checked={selections[question.id].includes(option)}
                    text={optionText(dict, question.id, option)}
                    onChange={() => {
                      setMissing(false);
                      setSelections((current) =>
                        select(current, question.id, option),
                      );
                    }}
                  />
                ))}
              </div>
            </div>

            <div role="alert" className="min-h-6 pt-4 text-sm text-danger">
              {missing ? <p id={`${id}-missing`}>{dict.missing}</p> : null}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              {step > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  className="-ml-4 cursor-pointer !px-4"
                  onClick={() => goTo(step - 1)}
                >
                  <ArrowLeft aria-hidden="true" className="size-4" />
                  {dict.back}
                </Button>
              ) : (
                <span />
              )}
              <Button
                type="button"
                className="cursor-pointer"
                onClick={() => {
                  if (selections[question.id].length === 0) setMissing(true);
                  else goTo(step + 1);
                }}
              >
                {step === total - 1 ? dict.showResult : dict.next}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : result ? (
        <Result
          key={`${result.recommendation}-${result.commercial.primary}-${result.reason}`}
          dict={dict.result}
          result={result}
          headingRef={headingRef}
          productHref={productHref}
          onEnquiry={openEnquiry}
          onEdit={() => goTo(total - 1)}
          onRestart={restart}
        />
      ) : null}

      <p className="flex items-start gap-3 border-t border-line px-5 py-4 text-sm leading-relaxed text-pretty text-ink-soft sm:px-8 lg:px-10">
        <Lock
          aria-hidden="true"
          strokeWidth={1.5}
          className="mt-0.5 size-4 shrink-0 text-gold"
        />
        {dict.privacy}
      </p>
      <noscript>
        <p className="border-t border-line px-5 py-4 text-sm text-ink sm:px-8 lg:px-10">
          {dict.noScript}{" "}
          <a
            href={`${localePath("services", locale)}#local-ai`}
            className="text-gold-soft underline"
          >
            {dict.noScriptCta}
          </a>
        </p>
      </noscript>
    </div>
  );
}

function optionText(
  dict: AssessmentContent,
  question: keyof AssessmentContent["questions"],
  option: string,
) {
  const options: Record<string, { label: string; hint?: string }> =
    dict.questions[question].options;
  return options[option]!;
}

function StepOverview({
  dict,
  step,
}: {
  dict: AssessmentContent;
  step: number;
}) {
  return (
    <ol className="hidden flex-col gap-1 border-r border-line bg-inset p-8 lg:flex">
      {QUESTIONS.map((item, index) => {
        const done = index < step;
        const current = index === step;
        return (
          <li
            key={item.id}
            aria-current={current ? "step" : undefined}
            className={`flex items-center gap-3 py-2.5 text-sm font-medium ${
              current ? "text-ink" : done ? "text-ink-soft" : "text-ink-faint"
            }`}
          >
            <span
              aria-hidden="true"
              className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                current
                  ? "border-gold bg-gold text-bg-deep"
                  : done
                    ? "border-gold-line text-gold"
                    : "border-line-strong"
              }`}
            >
              {done ? <Check className="size-3.5" /> : index + 1}
            </span>
            {dict.questions[item.id].step}
          </li>
        );
      })}
    </ol>
  );
}

function Option({
  name,
  multiple,
  checked,
  text,
  onChange,
}: {
  name: string;
  multiple: boolean;
  checked: boolean;
  text: { label: string; hint?: string };
  onChange: () => void;
}) {
  return (
    <label
      className={`relative flex cursor-pointer items-start gap-3.5 rounded-card border p-4 transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold ${
        checked
          ? "border-gold bg-gold-tint text-ink"
          : "border-line-strong text-ink-soft hover:bg-surface hover:text-ink"
      }`}
    >
      <input
        type={multiple ? "checkbox" : "radio"}
        name={name}
        checked={checked}
        onChange={onChange}
        autoComplete="off"
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center border ${
          multiple ? "rounded-[6px]" : "rounded-full"
        } ${checked ? "border-gold bg-gold text-bg-deep" : "border-ink-faint"}`}
      >
        {checked ? <Check strokeWidth={3} className="size-3" /> : null}
      </span>
      <span className="min-w-0">
        <span className="block font-medium">{text.label}</span>
        {text.hint ? (
          <span className="mt-0.5 block text-sm text-ink-soft">{text.hint}</span>
        ) : null}
      </span>
    </label>
  );
}

function exampleApplications(applications: Application[]): Application[] {
  const concrete = applications.filter((item) => item !== "exploring");
  const list = concrete.length > 0 ? concrete : applications;
  return list.slice(0, MAX_EXAMPLES);
}

function CriticalNotes({
  dict,
  considerations,
}: {
  dict: AssessmentContent["result"];
  considerations: AssessmentResult["considerations"];
}) {
  const critical = considerations.filter(
    (item) => item === "sensitiveData" || item === "confidentialData",
  );
  if (critical.length === 0) return null;
  return (
    <div className="flex flex-col gap-3">
      {critical.map((item) => (
        <p
          key={item}
          className="text-sm leading-relaxed text-pretty text-ink-soft"
        >
          <span className="font-medium text-ink">
            {dict.considerations[item].title}:{" "}
          </span>
          {dict.considerations[item].body}
        </p>
      ))}
    </div>
  );
}

function Result({
  dict,
  result,
  headingRef,
  productHref,
  onEnquiry,
  onEdit,
  onRestart,
}: {
  dict: AssessmentContent["result"];
  result: AssessmentResult;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  productHref: string;
  onEnquiry: (
    service: ServiceInterest,
    title: string,
    trigger: HTMLButtonElement,
  ) => void;
  onEdit: () => void;
  onRestart: () => void;
}) {
  const direction = dict.directions[result.recommendation];
  const serviceId = commercialToServiceInterest(result.commercial.primary);
  const serviceTitle = dict.serviceNames[result.commercial.primary];
  const ctaLabel = dict.serviceCtas[result.commercial.primary];
  const examples = exampleApplications(result.applications);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const recommendationPanel = (
    <aside className="flex flex-col gap-4 rounded-panel border border-line bg-bg-deep/40 p-5 sm:p-6 lg:border-gold-line/40 lg:bg-inset">
      <p className="font-mono text-xs tracking-wider text-gold uppercase">
        {dict.recommendationEyebrow}
      </p>
      <p className="font-display text-lg font-medium text-ink">{serviceTitle}</p>
      <p className="text-sm leading-relaxed text-pretty text-ink-soft">
        {dict.serviceExplanations[result.commercial.explanationKey]}
      </p>
      {result.commercial.secondary ? (
        <p className="text-sm text-ink-faint">
          {dict.secondaryServiceLabel}:{" "}
          {dict.serviceNames[result.commercial.secondary]}
        </p>
      ) : null}
      <Button
        type="button"
        className="w-full cursor-pointer sm:w-auto"
        onClick={(event) =>
          onEnquiry(serviceId, serviceTitle, event.currentTarget)
        }
      >
        {ctaLabel}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
      {result.showHub ? (
        <div className="border-t border-line pt-4">
          <p className="font-display text-sm font-medium text-ink">
            {dict.hub.name}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-soft">
            {dict.hub.description}
          </p>
          <Link href={productHref} className={`mt-2 inline-block ${hubLinkClass}`}>
            {dict.hub.link}
          </Link>
        </div>
      ) : null}
    </aside>
  );

  return (
    <div
      data-recommendation={result.recommendation}
      data-service={result.commercial.primary}
      className="animate-console-in"
    >
      <div className="p-5 sm:p-8 lg:p-10">
        <p className="text-sm font-semibold text-gold-soft lg:sr-only">
          {dict.label}
        </p>

        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-5 lg:gap-10 xl:gap-12">
          <div className="order-2 flex flex-col gap-5 lg:col-span-3 lg:order-1">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl font-medium tracking-tight text-balance text-ink outline-none sm:text-3xl"
            >
              {dict.headlines[result.headlineKey]}
            </h3>
            <p className="leading-relaxed text-pretty text-ink-soft">
              {dict.summaries[result.summaryKey]}
            </p>

            {examples.length > 0 ? (
              <section>
                <h4 className="text-sm font-semibold text-ink">
                  {dict.examplesTitle}
                </h4>
                <ul className="mt-2 flex flex-col gap-2">
                  {examples.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-pretty text-ink-soft"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-gold"
                      />
                      {dict.useCases[item]}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section>
              <h4 className="text-sm font-semibold text-ink">
                {dict.technicalTitle}
              </h4>
              <p className="mt-1 font-medium text-ink">{direction.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-ink-soft">
                {dict.conclusions[result.reason]}
              </p>
            </section>

            <CriticalNotes dict={dict} considerations={result.considerations} />
          </div>

          <div className="order-1 lg:col-span-2 lg:order-2">
            {recommendationPanel}
          </div>
        </div>

        <details
          className="group mt-8 rounded-card border border-line-strong bg-inset"
          open={detailsOpen}
          onToggle={(event) =>
            setDetailsOpen((event.currentTarget as HTMLDetailsElement).open)
          }
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ink marker:content-none">
            {detailsOpen ? dict.detailsHide : dict.detailsShow}
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="border-t border-line px-4 py-4 sm:px-5">
            <h4 className="font-display text-base font-medium text-ink">
              {dict.detailsTitle}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {direction.body}
            </p>
            {result.infrastructure.map((item) => (
              <p
                key={item}
                className="mt-3 text-sm leading-relaxed text-pretty text-ink-soft"
              >
                {dict.infrastructure[item]}
              </p>
            ))}
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {result.considerations
                .filter(
                  (item) =>
                    item !== "sensitiveData" && item !== "confidentialData",
                )
                .map((item) => (
                  <div key={item} className="py-3">
                    <dt className="text-sm font-medium text-ink">
                      {dict.considerations[item].title}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-pretty text-ink-soft">
                      {dict.considerations[item].body}
                    </dd>
                  </div>
                ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {dict.nextSteps[result.nextStep]}
            </p>
          </div>
        </details>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer !px-3"
            onClick={onEdit}
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {dict.edit}
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="cursor-pointer !px-3"
            onClick={onRestart}
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {dict.restart}
          </Button>
        </div>
        <p className="mt-4 text-sm text-ink-soft">{dict.ctaNote}</p>
      </div>
      <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-pretty text-ink-soft sm:px-8 lg:px-10">
        {dict.disclaimer}
      </p>
    </div>
  );
}