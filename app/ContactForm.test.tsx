// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import ContactForm from "./ContactForm";

const send = vi.fn<typeof fetch>();
beforeEach(() => { vi.stubGlobal("fetch", send); send.mockReset(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function form() {
  const view = render(<ContactForm formId="mobius-contact" className="form" buttonClassName="button" buttonLabel="送出">
    <label>姓名<input name="name" /></label>
    <label>信箱<input name="email" /></label>
  </ContactForm>);
  return view.container.querySelector("form")!;
}

function fill() {
  fireEvent.change(screen.getByLabelText("姓名"), { target: { value: "林小姐" } });
  fireEvent.change(screen.getByLabelText("信箱"), { target: { value: "lin@example.com" } });
}

describe("ContactForm", () => {
  it("sends entered fields, shows success and resets the form", async () => {
    send.mockResolvedValue({ ok: true, status: 200 } as Response);
    form(); fill(); fireEvent.click(screen.getByRole("button", { name: "送出" }));
    await screen.findByRole("status");
    expect(screen.getByRole("status").textContent).toContain("已收到您的訊息");
    expect((screen.getByLabelText("姓名") as HTMLInputElement).value).toBe("");
    expect(send).toHaveBeenCalledOnce();
    expect(JSON.parse(String(send.mock.calls[0][1]?.body))).toMatchObject({ form: "mobius-contact", name: "林小姐", email: "lin@example.com" });
  });

  it("shows the support email on server failure", async () => {
    send.mockResolvedValue({ ok: false, status: 502 } as Response);
    form(); fill(); fireEvent.click(screen.getByRole("button", { name: "送出" }));
    expect((await screen.findByRole("alert")).textContent).toContain("送出時發生問題");
    expect(screen.getByRole("link", { name: "service@saiens.tw" }).getAttribute("href")).toBe("mailto:service@saiens.tw");
    expect((screen.getByLabelText("姓名") as HTMLInputElement).value).toBe("林小姐");
    expect((screen.getByLabelText("信箱") as HTMLInputElement).value).toBe("lin@example.com");
  });

  it("shows the dedicated rate limit message", async () => {
    send.mockResolvedValue({ ok: false, status: 429 } as Response);
    form(); fill(); fireEvent.click(screen.getByRole("button", { name: "送出" }));
    expect((await screen.findByRole("alert")).textContent).toContain("送出次數過多");
  });

  it("disables repeated submission while pending", async () => {
    let finish!: (response: Response) => void;
    send.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
    form(); fill(); fireEvent.click(screen.getByRole("button", { name: "送出" }));
    const button = screen.getByRole("button", { name: "送出中" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(send).toHaveBeenCalledOnce();
    finish({ ok: true, status: 200 } as Response);
    await waitFor(() => expect(button.disabled).toBe(false));
  });

  it("keeps the honeypot away from keyboard and assistive technology", () => {
    const element = form().querySelector('input[name="ref_code"]')!;
    expect(element.getAttribute("tabindex")).toBe("-1");
    expect(element.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
