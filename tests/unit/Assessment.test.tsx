import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Assessment } from "@/components/localAi/Assessment";
import { en } from "@/lib/i18n/dictionaries/en";
import { localAiEn } from "@/lib/localAi/content/en";

const dict = localAiEn.assessment;
const servicesPage = en.servicesPage;
const q = dict.questions;

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

function setup() {
  render(
    <Assessment
      dict={dict}
      locale="en"
      servicesPage={servicesPage}
      productHref="/en/product"
    />,
  );
  const user = userEvent.setup();
  const next = () =>
    user.click(screen.getByRole("button", { name: dict.next }));
  const pick = (label: string) =>
    user.click(screen.getByLabelText(label, { exact: false }));
  return { user, next, pick };
}

async function complete({ user, next, pick }: ReturnType<typeof setup>) {
  await pick(q.applications.options.email.label);
  await next();
  await pick(q.sensitivity.options.sensitive.label);
  await next();
  await pick(q.infrastructure.options.server.label);
  await next();
  await pick(q.users.options.team.label);
  await next();
  await pick(q.priorities.options.performance.label);
  await next();
  await pick(q.aiStage.options.ownInfrastructure.label);
  await user.click(screen.getByRole("button", { name: dict.showResult }));
}

describe("Assessment", () => {
  it("does not advance on selection and asks for a missing answer", async () => {
    const { next, pick } = setup();
    await next();
    expect(screen.getByRole("alert")).toHaveTextContent(dict.missing);

    await pick(q.applications.options.documents.label);
    expect(screen.getByRole("alert")).toBeEmptyDOMElement();
  });

  it("clears other applications when exploring is selected", async () => {
    const { pick } = setup();
    await pick(q.applications.options.email.label);
    await pick(q.applications.options.exploring.label);
    const group = screen.getByRole("group", { name: q.applications.question });
    expect(within(group).getAllByRole("checkbox", { checked: true })).toHaveLength(1);
  });

  it("announces a compact result and opens enquiry with service only", async () => {
    const helpers = setup();
    await complete(helpers);

    const headline = dict.result.headlines.integrationSetup;
    expect(screen.getByRole("heading", { name: headline })).toHaveFocus();
    expect(screen.getByRole("status")).toHaveTextContent(headline);

    const cta = screen.getByRole("button", {
      name: new RegExp(dict.result.serviceCtas.localAiIntegration),
    });
    await helpers.user.click(cta);
    expect(
      screen.getByRole("dialog", { name: servicesPage.formTitle }),
    ).toBeVisible();
    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByLabelText(servicesPage.form.interest),
    ).toHaveValue("localAiIntegration");
  });

  it("clears everything on restart", async () => {
    const helpers = setup();
    await complete(helpers);
    await helpers.user.click(
      screen.getByRole("button", { name: dict.result.restart }),
    );
    const group = screen.getByRole("group", { name: q.applications.question });
    expect(within(group).queryAllByRole("checkbox", { checked: true })).toEqual(
      [],
    );
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });
});