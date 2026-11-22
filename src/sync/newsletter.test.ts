import { describe, expect, it } from "bun:test";
import {
  canonicalizeForDiff,
  LOCAL_NEWSLETTER_RESOURCE,
  REMOTE_NEWSLETTER_RESOURCE,
} from "./newsletter.js";

const newsletter = {
  id: "123",
  username: "test-newsletter",
  name: "Test Newsletter",
  description: "A test newsletter",
  creation_date: "2023-01-01",
  api_key: "test-key",
};

describe("newsletter", () => {
  describe("REMOTE_NEWSLETTER_RESOURCE", () => {
    it("should have serialize as identity function", () => {
      const result = REMOTE_NEWSLETTER_RESOURCE.serialize(newsletter);

      expect(result).toEqual(newsletter);
    });

    it("should have deserialize as identity function", () => {
      const result = REMOTE_NEWSLETTER_RESOURCE.deserialize(newsletter);

      expect(result).toEqual(newsletter);
    });
  });

  describe("canonicalizeForDiff", () => {
    it("should ignore fields the API does not accept on update", () => {
      const local = {
        id: "123",
        username: "test-newsletter",
        name: "Test Newsletter",
        description: "A test newsletter",
        creation_date: "2023-01-01",
        api_key: "",
        hosting_domain_status: "none",
        sort: "-publish_date",
      } as const;
      const remote = {
        ...local,
        api_key: "test-key",
        hosting_domain_status: "valid",
        sort: "publish_date",
      } as const;

      expect(canonicalizeForDiff(local)).toBe(canonicalizeForDiff(remote));
    });

    it("should detect changes to updatable fields", () => {
      expect(canonicalizeForDiff(newsletter)).not.toBe(
        canonicalizeForDiff({ ...newsletter, description: "Changed" }),
      );
    });
  });

  describe("LOCAL_NEWSLETTER_RESOURCE", () => {
    it("should have serialize as identity function", () => {
      const result = LOCAL_NEWSLETTER_RESOURCE.serialize(newsletter);

      expect(result).toEqual(newsletter);
    });

    it("should have deserialize as identity function", () => {
      const result = LOCAL_NEWSLETTER_RESOURCE.deserialize(newsletter);

      expect(result).toEqual(newsletter);
    });
  });
});
