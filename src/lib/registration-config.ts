/**
 * Single source of truth for AEIS 2027 registration categories.
 * Used by the registration form (client) and /api/register (server),
 * so the fields shown and the fields validated never drift apart.
 */

export const EVENT = {
  name: "Africa Education Innovation Summit 2027",
  shortName: "AEIS 2027",
  theme: "Reimagining Education in the Age of AI",
  date: "Saturday, 20 March 2027",
  venue: "Ilorin Innovation Hub, Ilorin",
  website: "aeis.tech2grassroots.africa",
  office:
    "Ilorin Innovation Lab, Kwara State Library Complex, Post Office, Ilorin",
  phone: "+234 806 640 6464",
  phoneHref: "tel:+2348066406464",
  email: "info@tech2grassroots.africa",
  registerPath: "/register",
};

export type Option = { value: string; label: string };

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "url"
  | "textarea"
  | "select"
  | "radio"
  | "checkbox";

export type Field = {
  kind?: "field";
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: Option[];
  placeholder?: string;
  help?: string;
  maxLength?: number;
  /** Only shown (and validated) when another field in the same scope has one of these values. */
  showIf?: { field: string; in: string[] };
};

export type Group = {
  kind: "group";
  name: string;
  label: string;
  itemLabel: string;
  help?: string;
  min: number;
  max: number;
  initial: number;
  fields: Field[];
};

export type Section = {
  title: string;
  description?: string;
  fields: (Field | Group)[];
};

export type RegistrationStatus =
  | "registered"
  | "pending"
  | "confirmed"
  | "declined"
  | "waitlisted";

export type Category = {
  value: string;
  label: string;
  /** Short code used in the reference number, e.g. AEIS27-CBT-4F9A2C */
  code: string;
  group: string;
  summary: string;
  fee?: string;
  /** Last day registration is accepted (inclusive, West Africa Time), YYYY-MM-DD. */
  closes?: string;
  capacity?: number;
  keyInfo?: { label: string; value: string }[];
  notes?: string[];
  /** "registered" = no approval needed; "pending" = needs approval; "attendance" = invited contributor confirming attendance. */
  statusRule: "registered" | "pending" | "attendance";
  sections: Section[];
  /** Which detail fields map onto the table's top-level columns. */
  db: {
    name: string;
    phone: string;
    email?: string;
    organisation?: string;
    role?: string;
    defaultRole: string;
  };
  nextStep: Partial<Record<RegistrationStatus, string>>;
};

/* ------------------------------------------------------------------ */
/* Reusable option lists and fields                                    */
/* ------------------------------------------------------------------ */

const yes = "yes";

const institutionTypes: Option[] = [
  { value: "university", label: "University" },
  { value: "polytechnic", label: "Polytechnic" },
  { value: "college-of-education", label: "College of Education" },
  { value: "other", label: "Other tertiary institution" },
];

const attendanceOptions: Option[] = [
  { value: "attending", label: "Yes, I will attend" },
  { value: "representative", label: "I will send a representative" },
  { value: "not-attending", label: "I am unable to attend" },
];

const attendanceFields: Field[] = [
  {
    name: "attendance",
    label: "Will you attend AEIS 2027 on Saturday, 20 March 2027?",
    type: "radio",
    required: true,
    options: attendanceOptions,
  },
  {
    name: "representativeName",
    label: "Representative's full name",
    type: "text",
    required: true,
    showIf: { field: "attendance", in: ["representative"] },
  },
  {
    name: "representativePhone",
    label: "Representative's phone number",
    type: "tel",
    required: true,
    showIf: { field: "attendance", in: ["representative"] },
  },
];

function adultContactFields(options?: { emailRequired?: boolean }): Field[] {
  return [
    { name: "fullName", label: "Full name", type: "text", required: true },
    {
      name: "position",
      label: "Title / position",
      type: "text",
      required: true,
      placeholder: "e.g. Director of Studies",
    },
    {
      name: "organisation",
      label: "Organisation / institution",
      type: "text",
      required: true,
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      required: options?.emailRequired ?? true,
    },
    { name: "phone", label: "Phone number", type: "tel", required: true },
  ];
}

const institutionSection: Section = {
  title: "Institution",
  fields: [
    {
      name: "institutionName",
      label: "Name of institution",
      type: "text",
      required: true,
    },
    {
      name: "institutionType",
      label: "Type of institution",
      type: "select",
      required: true,
      options: institutionTypes,
    },
    {
      name: "institutionLocation",
      label: "City and state",
      type: "text",
      required: true,
      placeholder: "e.g. Ilorin, Kwara State",
    },
  ],
};

function coordinatorSection(title: string, description: string): Section {
  return {
    title,
    description,
    fields: [
      {
        name: "coordinatorName",
        label: "Full name",
        type: "text",
        required: true,
      },
      {
        name: "coordinatorPosition",
        label: "Position / office",
        type: "text",
        required: true,
        placeholder: "e.g. Dean, Faculty of Education",
      },
      {
        name: "coordinatorEmail",
        label: "Email address",
        type: "email",
        required: true,
      },
      {
        name: "coordinatorPhone",
        label: "Phone number",
        type: "tel",
        required: true,
      },
    ],
  };
}

const coordinatorDb = {
  name: "coordinatorName",
  phone: "coordinatorPhone",
  email: "coordinatorEmail",
  organisation: "institutionName",
};

const attendanceNextSteps = {
  confirmed:
    "Thank you for confirming. Event-day details, including arrival time and access arrangements, will be sent to the email and phone number you provided.",
  declined:
    "Thank you for letting us know. We are sorry you cannot join us and hope to welcome you at a future AEIS event.",
};

/* ------------------------------------------------------------------ */
/* Categories (in the order shown in the dropdown)                     */
/* ------------------------------------------------------------------ */

export const CATEGORIES: Category[] = [
  {
    value: "school-hackathon",
    label: "Secondary-school hackathon team",
    code: "HCK",
    group: "Future Tech competitions",
    summary:
      "Register a school team of 3–5 students with a supervising teacher for the Future Tech School Hackathon.",
    fee: "₦25,000 per school team",
    closes: "2027-02-19",
    capacity: 20,
    keyInfo: [
      { label: "Registration closes", value: "19 February 2027" },
      { label: "Fee", value: "₦25,000 per school team" },
      { label: "Team", value: "3–5 students + 1 supervising teacher" },
      { label: "Places", value: "Limited to 20 schools" },
      { label: "Orientation", value: "4 March 2027" },
      { label: "Initial presentations", value: "12 March 2027" },
      { label: "Finals & awards", value: "20 March 2027 at AEIS" },
    ],
    notes: [
      "Times and locations for the orientation and initial presentations will be communicated to registered schools.",
    ],
    statusRule: "pending",
    sections: [
      {
        title: "School",
        fields: [
          { name: "schoolName", label: "School name", type: "text", required: true },
          {
            name: "schoolAddress",
            label: "School address",
            type: "text",
            required: true,
          },
          {
            name: "schoolLocation",
            label: "LGA and state",
            type: "text",
            required: true,
            placeholder: "e.g. Ilorin West, Kwara State",
          },
        ],
      },
      {
        title: "Supervising teacher",
        description:
          "The supervising teacher is our main contact for the team.",
        fields: [
          { name: "teacherName", label: "Full name", type: "text", required: true },
          { name: "teacherPhone", label: "Phone number", type: "tel", required: true },
          {
            name: "teacherEmail",
            label: "Email address",
            type: "email",
            help: "Optional, but recommended.",
          },
          {
            name: "teacherSubject",
            label: "Subject taught",
            type: "text",
            placeholder: "e.g. Computer Studies",
          },
        ],
      },
      {
        title: "Team members",
        fields: [
          {
            kind: "group",
            name: "students",
            label: "Students",
            itemLabel: "Student",
            help: "Enter 3 to 5 students. Students do not need their own email address.",
            min: 3,
            max: 5,
            initial: 3,
            fields: [
              { name: "name", label: "Student's full name", type: "text", required: true },
              {
                name: "class",
                label: "Class",
                type: "select",
                required: true,
                options: ["JSS1", "JSS2", "JSS3", "SS1", "SS2", "SS3"].map(
                  (c) => ({ value: c, label: c }),
                ),
              },
            ],
          },
          {
            name: "projectIdea",
            label: "Problem area or project idea",
            type: "textarea",
            help: "Optional. Tell us briefly what your team would like to work on.",
          },
        ],
      },
    ],
    db: {
      name: "teacherName",
      phone: "teacherPhone",
      email: "teacherEmail",
      organisation: "schoolName",
      defaultRole: "supervising-teacher",
    },
    nextStep: {
      pending:
        "Your school's application is pending review. Places are limited to 20 schools. Our team will contact the supervising teacher to confirm your place and share how to pay the ₦25,000 team fee.",
      waitlisted:
        "All 20 places have currently been allocated, so your school has been added to the waiting list. We will contact the supervising teacher if a place becomes available.",
    },
  },
  {
    value: "cbt",
    label: "Individual CBT competitor",
    code: "CBT",
    group: "Future Tech competitions",
    summary:
      "Register an SS1–SS3 student for the individual computer-based (CBT) Digital Technology Competition.",
    fee: "Free to register · ₦2,500 only after passing Stage One",
    closes: "2027-01-15",
    keyInfo: [
      { label: "Registration closes", value: "15 January 2027" },
      { label: "Eligibility", value: "SS1–SS3 students" },
      { label: "Stage One", value: "23 January 2027 · online, from anywhere" },
      { label: "Stage Two", value: "13 February 2027 · at our office" },
      { label: "Final assessment", value: "27 February 2027 · at our office" },
      {
        label: "Fee",
        value: "₦2,500, payable only after passing Stage One, to proceed to Stage Two",
      },
    ],
    notes: [
      "Assessment times and access details will be communicated to registrants.",
      "Stage Two qualifiers receive invitations to the summit. Winners are awarded at AEIS on 20 March 2027.",
      `Office: ${EVENT.office}.`,
    ],
    statusRule: "registered",
    sections: [
      {
        title: "Student",
        fields: [
          { name: "studentName", label: "Student's full name", type: "text", required: true },
          {
            name: "studentClass",
            label: "Class",
            type: "radio",
            required: true,
            options: ["SS1", "SS2", "SS3"].map((c) => ({ value: c, label: c })),
          },
          { name: "schoolName", label: "School name", type: "text", required: true },
          {
            name: "schoolLocation",
            label: "Town / LGA and state",
            type: "text",
            required: true,
            placeholder: "e.g. Ilorin East, Kwara State",
          },
        ],
      },
      {
        title: "Contact details",
        description:
          "Assessment times and access details will be sent here. You may use the student's own contact or that of a parent, guardian or teacher.",
        fields: [
          {
            name: "contactOwner",
            label: "Whose contact details are these?",
            type: "select",
            required: true,
            options: [
              { value: "student", label: "The student's own" },
              { value: "parent", label: "Parent" },
              { value: "guardian", label: "Guardian" },
              { value: "teacher", label: "Teacher" },
            ],
          },
          {
            name: "contactName",
            label: "Name of parent / guardian / teacher",
            type: "text",
            required: true,
            showIf: { field: "contactOwner", in: ["parent", "guardian", "teacher"] },
          },
          { name: "contactPhone", label: "Phone number", type: "tel", required: true },
          {
            name: "contactEmail",
            label: "Email address",
            type: "email",
            help: "Optional. A personal student email is not required.",
          },
        ],
      },
      {
        title: "Confirmation",
        fields: [
          {
            name: "guardianAware",
            label:
              "A parent, guardian or teacher is aware of this registration.",
            type: "checkbox",
            required: true,
          },
        ],
      },
    ],
    db: {
      name: "studentName",
      phone: "contactPhone",
      email: "contactEmail",
      organisation: "schoolName",
      defaultRole: "student",
    },
    nextStep: {
      registered:
        "You are registered for Stage One (online, 23 January 2027). Assessment times and access details will be sent to the contact you provided. No payment is needed now: the ₦2,500 fee is only payable if you pass Stage One and proceed to Stage Two.",
    },
  },
  {
    value: "tertiary-lecturers",
    label: "Tertiary lecturer delegation",
    code: "LEC",
    group: "Tertiary institutions",
    summary:
      "Each tertiary institution nominates three lecturers to attend AEIS 2027.",
    keyInfo: [
      { label: "Delegation", value: "3 lecturers per institution" },
      { label: "Summit", value: EVENT.date },
    ],
    notes: [
      "Student delegates are nominated separately under “Tertiary student delegation”.",
    ],
    statusRule: "pending",
    sections: [
      institutionSection,
      coordinatorSection(
        "Nominating officer",
        "The staff member submitting this nomination on behalf of the institution.",
      ),
      {
        title: "Nominated lecturers",
        fields: [
          {
            kind: "group",
            name: "lecturers",
            label: "Lecturers",
            itemLabel: "Lecturer",
            help: "Nominate three lecturers.",
            min: 3,
            max: 3,
            initial: 3,
            fields: [
              { name: "name", label: "Full name", type: "text", required: true },
              { name: "department", label: "Department", type: "text", required: true },
              { name: "email", label: "Email address", type: "email", required: true },
              { name: "phone", label: "Phone number", type: "tel", required: true },
            ],
          },
        ],
      },
    ],
    db: { ...coordinatorDb, defaultRole: "nominating-officer" },
    nextStep: {
      pending:
        "Your institution's lecturer nominations are pending confirmation. The organising team will contact the nominating officer to confirm the delegation.",
    },
  },
  {
    value: "tertiary-students",
    label: "Tertiary student delegation",
    code: "STU",
    group: "Tertiary institutions",
    summary:
      "Each tertiary institution nominates up to ten students. Prospective student exhibitors are identified within this delegation.",
    keyInfo: [
      { label: "Delegation", value: "Up to 10 students per institution" },
      { label: "Exhibitors", value: "Identify prospective exhibitors among the ten" },
      { label: "Summit", value: EVENT.date },
    ],
    notes: [
      "Students do not need a personal email address. A phone number (their own or a parent's, guardian's or lecturer's) is enough.",
    ],
    statusRule: "pending",
    sections: [
      institutionSection,
      coordinatorSection(
        "Delegation coordinator",
        "The staff member (or student lead) coordinating the student delegation.",
      ),
      {
        title: "Nominated students",
        fields: [
          {
            kind: "group",
            name: "students",
            label: "Students",
            itemLabel: "Student",
            help: "Nominate up to ten students. Tick “Prospective exhibitor” for any student who would like to exhibit a project.",
            min: 1,
            max: 10,
            initial: 1,
            fields: [
              { name: "name", label: "Full name", type: "text", required: true },
              { name: "course", label: "Course of study", type: "text", required: true },
              {
                name: "level",
                label: "Level",
                type: "text",
                required: true,
                placeholder: "e.g. 300L / ND2",
              },
              {
                name: "phone",
                label: "Phone number",
                type: "tel",
                required: true,
                help: "Own, or a parent's / guardian's / lecturer's.",
              },
              {
                name: "email",
                label: "Email address",
                type: "email",
                help: "Optional.",
              },
              {
                name: "exhibitor",
                label: "Prospective exhibitor",
                type: "checkbox",
              },
              {
                name: "projectTitle",
                label: "Project title",
                type: "text",
                required: true,
                showIf: { field: "exhibitor", in: [yes] },
              },
              {
                name: "projectDescription",
                label: "Brief project description",
                type: "textarea",
                required: true,
                maxLength: 800,
                showIf: { field: "exhibitor", in: [yes] },
              },
              {
                name: "displayRequirements",
                label: "Display requirements",
                type: "textarea",
                required: true,
                maxLength: 500,
                placeholder: "e.g. table, power socket, screen, internet",
                showIf: { field: "exhibitor", in: [yes] },
              },
            ],
          },
        ],
      },
    ],
    db: { ...coordinatorDb, defaultRole: "delegation-coordinator" },
    nextStep: {
      pending:
        "Your institution's student delegation is pending confirmation. The organising team will contact the coordinator to confirm the delegation and any exhibition space for prospective exhibitors.",
    },
  },
  {
    value: "exhibitor",
    label: "Innovation exhibitor",
    code: "EXH",
    group: "Exhibition, sponsors & partners",
    summary:
      "Apply to showcase a technology or education innovation at the AEIS 2027 exhibition.",
    notes: [
      "Tertiary students who wish to exhibit should be nominated within their institution's ten-student delegation.",
    ],
    statusRule: "pending",
    sections: [
      {
        title: "Exhibitor",
        fields: [
          {
            name: "exhibitorType",
            label: "Exhibitor type",
            type: "select",
            required: true,
            options: [
              { value: "secondary-school", label: "Secondary school" },
              { value: "tertiary-institution", label: "Tertiary institution" },
              { value: "startup", label: "Startup / company" },
              { value: "organisation", label: "Organisation / NGO" },
              { value: "individual", label: "Individual innovator" },
            ],
          },
          {
            name: "organisation",
            label: "Organisation / school / institution",
            type: "text",
            required: true,
          },
          { name: "contactName", label: "Contact person", type: "text", required: true },
          { name: "contactPhone", label: "Phone number", type: "tel", required: true },
          {
            name: "contactEmail",
            label: "Email address",
            type: "email",
            help: "Optional for student exhibitors.",
          },
        ],
      },
      {
        title: "Project",
        fields: [
          { name: "projectTitle", label: "Project title", type: "text", required: true },
          {
            name: "projectDescription",
            label: "Brief description",
            type: "textarea",
            required: true,
            maxLength: 1000,
          },
          {
            name: "displayRequirements",
            label: "Display requirements",
            type: "textarea",
            required: true,
            maxLength: 600,
            placeholder:
              "e.g. table, number of power sockets, screen, internet, floor space",
          },
        ],
      },
    ],
    db: {
      name: "contactName",
      phone: "contactPhone",
      email: "contactEmail",
      organisation: "organisation",
      defaultRole: "exhibitor",
    },
    nextStep: {
      pending:
        "Your exhibition application is pending review. We will contact you to confirm your space and display arrangements.",
    },
  },
  {
    value: "sponsor",
    label: "Sponsor",
    code: "SPN",
    group: "Exhibition, sponsors & partners",
    summary: "Support AEIS 2027 through funding, prizes, in-kind or media sponsorship.",
    statusRule: "pending",
    sections: [
      {
        title: "Organisation and contact",
        fields: [
          { name: "organisation", label: "Organisation name", type: "text", required: true },
          { name: "website", label: "Website", type: "url", placeholder: "https://" },
          { name: "contactName", label: "Contact person", type: "text", required: true },
          { name: "contactRole", label: "Position", type: "text", required: true },
          { name: "contactEmail", label: "Email address", type: "email", required: true },
          { name: "contactPhone", label: "Phone number", type: "tel", required: true },
        ],
      },
      {
        title: "Support offered",
        fields: [
          {
            name: "supportType",
            label: "Type of support",
            type: "select",
            required: true,
            options: [
              { value: "headline", label: "Headline sponsorship" },
              { value: "financial", label: "Financial sponsorship" },
              { value: "prizes", label: "Prizes and awards" },
              { value: "in-kind", label: "In-kind (equipment, venue, catering, etc.)" },
              { value: "media", label: "Media sponsorship" },
              { value: "other", label: "Other" },
            ],
          },
          {
            name: "supportDetails",
            label: "Describe the support you would like to offer",
            type: "textarea",
            required: true,
          },
          {
            name: "supportValue",
            label: "Estimated value",
            type: "text",
            help: "Optional.",
          },
        ],
      },
    ],
    db: {
      name: "contactName",
      phone: "contactPhone",
      email: "contactEmail",
      organisation: "organisation",
      defaultRole: "sponsor",
    },
    nextStep: {
      pending:
        "Your sponsorship offer is pending review. Our partnerships team will contact you to discuss the details.",
    },
  },
  {
    value: "partner",
    label: "Partner",
    code: "PTN",
    group: "Exhibition, sponsors & partners",
    summary:
      "Collaborate with Tech2Grassroots Africa on AEIS 2027 programmes, outreach or innovation labs.",
    statusRule: "pending",
    sections: [
      {
        title: "Organisation and contact",
        fields: [
          { name: "organisation", label: "Organisation name", type: "text", required: true },
          {
            name: "organisationType",
            label: "Organisation type",
            type: "select",
            required: true,
            options: [
              { value: "government", label: "Government / agency" },
              { value: "education", label: "Educational institution" },
              { value: "ngo", label: "NGO / development partner" },
              { value: "technology", label: "Technology company" },
              { value: "other", label: "Other" },
            ],
          },
          { name: "website", label: "Website", type: "url", placeholder: "https://" },
          { name: "contactName", label: "Contact person", type: "text", required: true },
          { name: "contactRole", label: "Position", type: "text", required: true },
          { name: "contactEmail", label: "Email address", type: "email", required: true },
          { name: "contactPhone", label: "Phone number", type: "tel", required: true },
        ],
      },
      {
        title: "Collaboration offered",
        fields: [
          {
            name: "collaborationType",
            label: "Type of collaboration",
            type: "select",
            required: true,
            options: [
              { value: "programme", label: "Programme / content partner" },
              { value: "institutional", label: "Institutional partner" },
              { value: "technology", label: "Technology partner" },
              { value: "community", label: "Community / outreach partner" },
              { value: "innovation-lab", label: "Innovation lab partnership" },
              { value: "other", label: "Other" },
            ],
          },
          {
            name: "collaborationDetails",
            label: "Describe the collaboration you would like to offer",
            type: "textarea",
            required: true,
          },
        ],
      },
    ],
    db: {
      name: "contactName",
      phone: "contactPhone",
      email: "contactEmail",
      organisation: "organisation",
      defaultRole: "partner",
    },
    nextStep: {
      pending:
        "Your partnership proposal is pending review. Our partnerships team will contact you to discuss next steps.",
    },
  },
  {
    value: "guest",
    label: "Invited guest",
    code: "GST",
    group: "Invited contributors",
    summary: "Confirm your attendance if you have received an invitation to AEIS 2027.",
    statusRule: "attendance",
    sections: [
      { title: "Your details", fields: adultContactFields() },
      {
        title: "Attendance",
        fields: [
          ...attendanceFields,
          {
            name: "invitedBy",
            label: "Invitation reference or who invited you",
            type: "text",
            help: "Optional.",
          },
          {
            name: "accessNeeds",
            label: "Accessibility or other requirements",
            type: "textarea",
            help: "Optional.",
          },
        ],
      },
    ],
    db: {
      name: "fullName",
      phone: "phone",
      email: "email",
      organisation: "organisation",
      defaultRole: "guest",
    },
    nextStep: attendanceNextSteps,
  },
  {
    value: "speaker",
    label: "Speaker / panelist / moderator / workshop facilitator",
    code: "SPK",
    group: "Invited contributors",
    summary:
      "Confirm your participation if you have been invited to speak, sit on a panel, moderate or facilitate a workshop.",
    statusRule: "attendance",
    sections: [
      {
        title: "Your role",
        fields: [
          {
            name: "role",
            label: "Invited as",
            type: "select",
            required: true,
            options: [
              { value: "speaker", label: "Speaker" },
              { value: "panelist", label: "Panelist" },
              { value: "moderator", label: "Moderator" },
              { value: "workshop-facilitator", label: "Workshop facilitator" },
            ],
          },
          {
            name: "sessionTopic",
            label: "Session or topic",
            type: "text",
            help: "Optional, if already agreed.",
          },
        ],
      },
      { title: "Your details", fields: adultContactFields() },
      {
        title: "Attendance and requirements",
        fields: [
          ...attendanceFields,
          {
            name: "bio",
            label: "Short bio",
            type: "textarea",
            help: "Optional. Used for the programme and introductions.",
          },
          {
            name: "avRequirements",
            label: "Audio-visual or session requirements",
            type: "textarea",
            help: "Optional.",
          },
        ],
      },
    ],
    db: {
      name: "fullName",
      phone: "phone",
      email: "email",
      organisation: "organisation",
      role: "role",
      defaultRole: "speaker",
    },
    nextStep: attendanceNextSteps,
  },
  {
    value: "judge-mentor",
    label: "Judge / mentor",
    code: "JDG",
    group: "Invited contributors",
    summary:
      "Confirm your participation if you have been invited to judge or mentor the Future Tech competitions.",
    statusRule: "attendance",
    sections: [
      {
        title: "Your role",
        fields: [
          {
            name: "role",
            label: "Invited as",
            type: "select",
            required: true,
            options: [
              { value: "judge", label: "Judge" },
              { value: "mentor", label: "Mentor" },
              { value: "judge-and-mentor", label: "Judge and mentor" },
            ],
          },
          {
            name: "competition",
            label: "Competition",
            type: "select",
            required: true,
            options: [
              { value: "hackathon", label: "Secondary-school hackathon" },
              { value: "cbt", label: "CBT competition" },
              { value: "exhibition", label: "Innovation exhibition" },
              { value: "any", label: "Any / as assigned" },
            ],
          },
          {
            name: "expertise",
            label: "Areas of expertise",
            type: "textarea",
            required: true,
          },
        ],
      },
      { title: "Your details", fields: adultContactFields() },
      { title: "Attendance", fields: attendanceFields },
    ],
    db: {
      name: "fullName",
      phone: "phone",
      email: "email",
      organisation: "organisation",
      role: "role",
      defaultRole: "judge",
    },
    nextStep: attendanceNextSteps,
  },
  {
    value: "media",
    label: "Media",
    code: "MED",
    group: "Media & organising team",
    summary: "Apply for media accreditation to cover AEIS 2027.",
    statusRule: "pending",
    sections: [
      {
        title: "Your details",
        fields: [
          { name: "fullName", label: "Full name", type: "text", required: true },
          { name: "outlet", label: "Media organisation / outlet", type: "text", required: true },
          {
            name: "mediaRole",
            label: "Role",
            type: "select",
            required: true,
            options: [
              { value: "reporter", label: "Reporter / journalist" },
              { value: "photographer", label: "Photographer" },
              { value: "videographer", label: "Videographer / camera crew" },
              { value: "editor", label: "Editor / producer" },
              { value: "creator", label: "Content creator / blogger" },
              { value: "other", label: "Other" },
            ],
          },
          {
            name: "mediaType",
            label: "Media type",
            type: "select",
            required: true,
            options: [
              { value: "print", label: "Print" },
              { value: "tv", label: "Television" },
              { value: "radio", label: "Radio" },
              { value: "online", label: "Online" },
              { value: "social", label: "Social media" },
            ],
          },
          { name: "email", label: "Email address", type: "email", required: true },
          { name: "phone", label: "Phone number", type: "tel", required: true },
        ],
      },
      {
        title: "Coverage",
        fields: [
          {
            name: "coveragePlans",
            label: "Planned coverage",
            type: "textarea",
            help: "Optional.",
          },
          {
            name: "equipment",
            label: "Equipment you will bring",
            type: "text",
            help: "Optional.",
          },
        ],
      },
    ],
    db: {
      name: "fullName",
      phone: "phone",
      email: "email",
      organisation: "outlet",
      role: "mediaRole",
      defaultRole: "media",
    },
    nextStep: {
      pending:
        "Your media accreditation request is pending approval. We will contact you with accreditation details before the summit.",
    },
  },
  {
    value: "volunteer",
    label: "Organising team / volunteer",
    code: "VOL",
    group: "Media & organising team",
    summary: "Join the AEIS 2027 organising team as a volunteer.",
    statusRule: "pending",
    sections: [
      {
        title: "Your details",
        fields: [
          { name: "fullName", label: "Full name", type: "text", required: true },
          { name: "phone", label: "Phone number", type: "tel", required: true },
          {
            name: "email",
            label: "Email address",
            type: "email",
            help: "Optional.",
          },
          {
            name: "organisation",
            label: "School / institution / workplace",
            type: "text",
          },
        ],
      },
      {
        title: "How you would like to help",
        fields: [
          {
            name: "area",
            label: "Preferred area",
            type: "select",
            required: true,
            options: [
              { value: "registration", label: "Registration and accreditation" },
              { value: "logistics", label: "Logistics and venue" },
              { value: "protocol", label: "Protocol and guest relations" },
              { value: "technical", label: "Technical / AV / IT support" },
              { value: "media", label: "Media and social media" },
              { value: "competitions", label: "Competition support" },
              { value: "any", label: "Anywhere I am needed" },
            ],
          },
          {
            name: "availability",
            label: "Availability",
            type: "select",
            required: true,
            options: [
              { value: "pre-and-event", label: "Before the event and on the day" },
              { value: "event-day", label: "Event day only (20 March 2027)" },
            ],
          },
          {
            name: "experience",
            label: "Relevant experience",
            type: "textarea",
            help: "Optional.",
          },
        ],
      },
    ],
    db: {
      name: "fullName",
      phone: "phone",
      email: "email",
      organisation: "organisation",
      defaultRole: "volunteer",
    },
    nextStep: {
      pending:
        "Your volunteer application is pending review. The organising team will contact you about roles and briefing sessions.",
    },
  },
];

export const CATEGORY_GROUPS = Array.from(
  new Set(CATEGORIES.map((c) => c.group)),
);

export function getCategory(value: string | undefined | null) {
  return CATEGORIES.find((c) => c.value === value);
}

/* ------------------------------------------------------------------ */
/* Deadlines                                                           */
/* ------------------------------------------------------------------ */

/** Registration stays open until 23:59:59 West Africa Time on the closing date. */
export function isClosed(category: Category, now = new Date()) {
  if (!category.closes) return false;
  return now.getTime() > new Date(`${category.closes}T23:59:59+01:00`).getTime();
}

/* ------------------------------------------------------------------ */
/* Visibility + validation (shared by form and API)                    */
/* ------------------------------------------------------------------ */

export type Scope = Record<string, unknown>;

export function isGroup(field: Field | Group): field is Group {
  return field.kind === "group";
}

function asString(value: unknown, type: FieldType) {
  if (type === "checkbox") {
    return value === true || value === yes ? yes : "";
  }
  return typeof value === "string" ? value.trim() : "";
}

export function isVisible(field: Field, scope: Scope) {
  if (!field.showIf) return true;
  const controller = scope[field.showIf.field];
  const value =
    controller === true ? yes : typeof controller === "string" ? controller : "";
  return field.showIf.in.includes(value);
}

function defaultMax(type: FieldType) {
  switch (type) {
    case "textarea":
      return 1500;
    case "email":
      return 254;
    case "tel":
      return 30;
    case "url":
      return 300;
    default:
      return 150;
  }
}

export function maxLengthFor(field: Field) {
  return field.maxLength ?? defaultMax(field.type);
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9()\s-]{7,20}$/;

function validateFields(
  fields: Field[],
  scope: Scope,
  prefix: string,
): { values?: Record<string, string>; error?: string } {
  const values: Record<string, string> = {};

  for (const field of fields) {
    if (!isVisible(field, scope)) continue;

    const value = asString(scope[field.name], field.type);
    const label = `${prefix}${field.label}`;

    if (!value) {
      if (field.required) {
        return {
          error:
            field.type === "checkbox"
              ? `Please confirm: ${label}`
              : `${label} is required.`,
        };
      }
      continue;
    }

    if (value.length > maxLengthFor(field)) {
      return { error: `${label} is too long.` };
    }

    if (field.type === "email" && !emailPattern.test(value)) {
      return { error: `${label}: please enter a valid email address.` };
    }

    if (field.type === "tel" && !phonePattern.test(value)) {
      return { error: `${label}: please enter a valid phone number.` };
    }

    if (field.type === "url") {
      try {
        new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
      } catch {
        return { error: `${label}: please enter a valid web address.` };
      }
    }

    if (
      (field.type === "select" || field.type === "radio") &&
      !field.options?.some((o) => o.value === value)
    ) {
      return { error: `${label}: please choose one of the options.` };
    }

    values[field.name] = field.type === "email" ? value.toLowerCase() : value;
  }

  return { values };
}

/** Validates and cleans submitted details; unknown keys are dropped. */
export function validateDetails(
  category: Category,
  input: unknown,
): { details?: Record<string, unknown>; error?: string } {
  const scope: Scope =
    input && typeof input === "object" && !Array.isArray(input)
      ? (input as Scope)
      : {};
  const details: Record<string, unknown> = {};

  for (const section of category.sections) {
    const plainFields = section.fields.filter((f): f is Field => !isGroup(f));
    const plain = validateFields(plainFields, scope, "");
    if (plain.error) return { error: plain.error };
    Object.assign(details, plain.values);

    for (const group of section.fields.filter(isGroup)) {
      const raw = Array.isArray(scope[group.name])
        ? (scope[group.name] as unknown[])
        : [];

      if (raw.length < group.min || raw.length > group.max) {
        return {
          error:
            group.min === group.max
              ? `Please provide exactly ${group.min} ${group.label.toLowerCase()}.`
              : `Please provide between ${group.min} and ${group.max} ${group.label.toLowerCase()}.`,
        };
      }

      const items: Record<string, string>[] = [];
      for (let i = 0; i < raw.length; i++) {
        const item =
          raw[i] && typeof raw[i] === "object" ? (raw[i] as Scope) : {};
        const result = validateFields(
          group.fields,
          item,
          `${group.itemLabel} ${i + 1}: `,
        );
        if (result.error) return { error: result.error };
        items.push(result.values ?? {});
      }
      details[group.name] = items;
    }
  }

  return { details };
}

/* ------------------------------------------------------------------ */
/* Status                                                              */
/* ------------------------------------------------------------------ */

export function resolveStatus(
  category: Category,
  details: Record<string, unknown>,
): RegistrationStatus {
  if (category.statusRule === "registered") return "registered";
  if (category.statusRule === "pending") return "pending";
  return details.attendance === "not-attending" ? "declined" : "confirmed";
}

export const STATUS_LABELS: Record<RegistrationStatus, string> = {
  registered: "Registered",
  pending: "Pending approval",
  confirmed: "Attendance confirmed",
  declined: "Unable to attend",
  waitlisted: "Waiting list",
};

export function nextStepFor(category: Category, status: RegistrationStatus) {
  return (
    category.nextStep[status] ??
    "Your registration has been received. We will contact you with the next steps."
  );
}
