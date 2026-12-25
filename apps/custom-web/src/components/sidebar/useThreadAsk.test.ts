import type { ThreadStructure } from "@t3tools/client-runtime/state/shell";
import { RuntimeRequestId, TurnItemId } from "@t3tools/contracts";
import * as DateTime from "effect/DateTime";
import { describe, expect, it } from "vite-plus/test";

import { firstTextLine, pendingAskText } from "./useThreadAsk";

type RuntimeRequest = ThreadStructure["runtimeRequests"][number];
type TurnItem = ThreadStructure["turnItems"][number];

function request(id: string, kind: string, createdAt: string, status = "pending"): RuntimeRequest {
  return {
    id: RuntimeRequestId.make(id),
    kind,
    status,
    createdAt: DateTime.makeUnsafe(createdAt),
    responseCapability: { type: "message" },
  } as unknown as RuntimeRequest;
}

function approvalItem(id: string, prompt: string, reason = "Needs permission"): TurnItem {
  return {
    id: TurnItemId.make(`${id}-item`),
    type: "approval_request",
    requestId: RuntimeRequestId.make(id),
    prompt,
    reason,
  } as unknown as TurnItem;
}

function inputItem(id: string, question: string): TurnItem {
  return {
    id: TurnItemId.make(`${id}-item`),
    type: "user_input_request",
    requestId: RuntimeRequestId.make(id),
    responseMode: "options",
    questions: [{ question }],
  } as unknown as TurnItem;
}

describe("firstTextLine", () => {
  it("strips markdown markers, skips code fences and caps line length", () => {
    expect(firstTextLine("\n```bash\n## **npm** `run` test\nsecond line")).toBe("npm run test");
    expect(firstTextLine("a".repeat(200))).toHaveLength(160);
    expect(firstTextLine("   \n  ")).toBeNull();
    expect(firstTextLine(null)).toBeNull();
  });
});

describe("pendingAskText", () => {
  it("returns null for null projection or no pending requests", () => {
    expect(pendingAskText(null)).toBeNull();
    expect(
      pendingAskText({
        runtimeRequests: [request("r1", "command", "2026-12-25T10:00:00.000Z", "answered")],
        turnItems: [approvalItem("r1", "npm test")],
      }),
    ).toBeNull();
  });

  it("shows the approval command, preferring the newest pending ask over an older question", () => {
    const projection = {
      runtimeRequests: [
        request("q1", "user_input", "2026-12-25T10:00:00.000Z"),
        request("a1", "command", "2026-12-25T10:05:00.000Z"),
      ],
      turnItems: [
        inputItem("q1", "Which chart library?"),
        approvalItem("a1", "npm run db:reset -- --env test"),
      ],
    };
    expect(pendingAskText(projection)).toBe("npm run db:reset -- --env test");

    const newerQuestion = {
      runtimeRequests: [
        request("a1", "command", "2026-12-25T10:00:00.000Z"),
        request("q1", "user_input", "2026-12-25T10:05:00.000Z"),
      ],
      turnItems: [approvalItem("a1", "npm test"), inputItem("q1", "**Which** chart library?")],
    };
    expect(pendingAskText(newerQuestion)).toBe("Which chart library?");
  });

  it("prefers a pending secret label over approval or question text", () => {
    const secretItem = {
      id: TurnItemId.make("secret-1"),
      type: "secret_request",
      secretStatus: "pending",
      label: "OpenAI API Key",
    } as unknown as TurnItem;
    expect(
      pendingAskText({
        runtimeRequests: [request("a1", "command", "2026-12-25T10:00:00.000Z")],
        turnItems: [approvalItem("a1", "npm test"), secretItem],
      }),
    ).toBe("OpenAI API Key");
  });
});
