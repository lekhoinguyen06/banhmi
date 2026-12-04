import { bake } from "../..";
import { aws } from "../packages/aws";
import { hono } from "../packages/hono";
import { postgres } from "../packages/postgres";
import { svelte } from "../packages/svelte";

// ------ Bake ------
const domains = [
  "app",

  "app_website",

  "app_website_stack",
  "app_website_stack_frontend",
  "app_website_stack_backend",
  "app_website_stack_provider",

  "app_website_dto",
  "app_website_dto_user",
  "app_website_dto_location",
  "app_website_dto_session",
] as const;
type Domain = (typeof domains)[number];
const views = ["all", "tour"] as const;
type View = (typeof views)[number];

const banhmi = bake<Domain, View>({ domains, views });

// ------ Eat ------
const app = banhmi
  .DOMAIN("app")
  .UBIQUITOUS("Pet House")
  .DESCRIPTION("We are a pet coffee chain.");

const frontend = banhmi
  .DOMAIN("app_website_stack_frontend")
  .UBIQUITOUS("Website Stack Frontend")
  .DESCRIPTION("Our technical stack for frontend.");

frontend.NOTE("Framework: " + frontend.REF(svelte));

const backend = banhmi
  .DOMAIN("app_website_stack_backend")
  .UBIQUITOUS("Website Stack Backend")
  .DESCRIPTION("Our technical stack for backend.");

backend.NOTE("Framework: " + backend.REF(hono));
backend.NOTE(
  `Backend database: ${backend.REF(postgres)} (on ${backend.REF(aws.DOMAINS.aws_rds)})`,
);

const provider = banhmi
  .DOMAIN("app_website_stack_provider")
  .UBIQUITOUS("Website Cloud Provider")
  .DESCRIPTION("Our cloud provider.");

provider.NOTE("Cloud provider: " + provider.REF(aws.DOMAINS.aws));

const dto = banhmi
  .DOMAIN("app_website_dto")
  .UBIQUITOUS("DTO")
  .DESCRIPTION("Our website main objects.");

type User = {
  id: string;
  name?: string;
  email: string;
  verified: boolean;
};

const userDTO = banhmi
  .DOMAIN("app_website_dto_user")
  .UBIQUITOUS("User")
  .DESCRIPTION("User object.")
  .SCHEMA<User>()({
  id: "User ID",
  name: "User name",
  email: "User email",
  verified: "Is user email verified",
});

type Location = {
  id: string;
  name: string;
  address: string;
  phone: string;
};

const locationDTO = banhmi
  .DOMAIN("app_website_dto_location")
  .UBIQUITOUS("Location")
  .DESCRIPTION("Location object.")
  .SCHEMA<Location>()({
  id: "Location ID",
  name: "Location name",
  address: "Location address",
  phone: "Location phone number",
});

type Session = {
  id: string;
  userId: string;
  locationId: string;
  startTime: string;
  endTime?: string;
};

const sessionDTO = banhmi
  .DOMAIN("app_website_dto_session")
  .UBIQUITOUS("Session")
  .DESCRIPTION("Session object.")
  .SCHEMA<Session>()({
  id: "Session ID",
  userId: "User ID",
  locationId: "Location ID",
  startTime: "Session start time",
  endTime: "Session end time",
});

export const dtoRules = {
  userLocationSession: dto.CLAUSE(
    `A ${dto.REF(userDTO)} can only be at one ${dto.REF(locationDTO)} in a ${dto.REF(sessionDTO)}`,
  ),
};

export const dtoNotes = {
  derivedFromDrizzle: dto.NOTE(
    `All DTOs' types are derived from the Drizzle ORM models.`,
  ),
};

banhmi
  .VIEW("tour")
  .NOTE("Welcome juniors to our early talent program.")
  .FROM("app")
  .NOTE("First, let's cover why we have a website")
  .FROM("app_website")
  .NOTE("Second, let's cover the technology stack for our website")
  .FROM("app_website_stack_provider")
  .FROM("app_website_stack_frontend")
  .FROM("app_website_stack_backend");
