import assert from "node:assert/strict";
import { contactFormSchema } from "../src/lib/contact-schema.ts";

const validMessage = {
  name: "Grace Achieng",
  email: "grace@example.com",
  subject: "Visiting this Sunday",
  message: "I would like to learn more about the Sunday service.",
};

assert.equal(contactFormSchema.safeParse(validMessage).success, true);
assert.equal(contactFormSchema.safeParse({ ...validMessage, name: "G" }).success, false);
assert.equal(contactFormSchema.safeParse({ ...validMessage, email: "not-an-email" }).success, false);
assert.equal(contactFormSchema.safeParse({ ...validMessage, subject: "x".repeat(121) }).success, false);
assert.equal(contactFormSchema.safeParse({ ...validMessage, message: "Too short" }).success, false);