// Photo, related services and questions for each service page. The main copy is in services.js.
export const SERVICE_PAGE = {
  breadcrumbHome: 'Home',
  breadcrumbServices: 'Services',
  breadcrumbLabel: 'Breadcrumb',
  quoteCta: 'Get a Quote for this',
  goodFor: 'Who this is for',
  keyPoints: 'What it covers',
  related: 'How it works with the rest of your plan',
  faqs: 'Common questions',
  railTitle: 'Talk it through',
  bandTitle: 'Ready to look at your options?',
  bandIntro: 'Tell us a little about your situation. We review every request ourselves.',
};

export const SERVICE_DETAILS = {
  'term-life-insurance': {
    photo: 'family-kitchen',
    related: [
      {
        slug: 'critical-illness-insurance',
        reason: 'Term life pays if you die. Critical illness can pay if you survive a serious diagnosis.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Covers the income you would lose while you are alive but unable to work.',
      },
      {
        slug: 'universal-life-insurance',
        reason: 'Worth comparing if you want coverage that does not end after a set term.',
      },
    ],
    faqs: [
      {
        q: 'How do I choose the length of the term?',
        a: 'Match it to the need. Many families choose a term that lasts until the mortgage is paid or the youngest child is financially independent.',
      },
      {
        q: 'What happens when the term ends?',
        a: 'Many policies can be renewed without a new medical, usually at a higher premium. Some can be converted to permanent coverage before a set age. Your policy sets out both options.',
      },
      {
        q: 'Do I need a medical exam?',
        a: 'It depends on your age, your health and the amount of coverage. Some applications need only a health questionnaire. Others need a nurse visit or medical records.',
      },
      {
        q: 'Is the benefit taxable?',
        a: 'A death benefit paid to a named beneficiary is generally received free of income tax in Canada. Speak with a tax adviser about your own situation.',
      },
    ],
  },
  'universal-life-insurance': {
    photo: 'three-generations',
    related: [
      {
        slug: 'term-life-insurance',
        reason: 'Some people pair a smaller permanent policy with term coverage for the expensive years.',
      },
      {
        slug: 'business-insurance',
        reason: 'Corporate-owned life insurance can be part of a business succession plan.',
      },
      {
        slug: 'critical-illness-insurance',
        reason: 'Helps you avoid drawing on long-term savings during a serious illness.',
      },
    ],
    faqs: [
      {
        q: 'How is this different from term life?',
        a: 'Term life covers a set number of years. Universal life is designed to last your whole life and includes a savings component. It costs more for the same starting benefit.',
      },
      {
        q: 'Is growth on the cash value guaranteed?',
        a: 'Not in general. It depends on the investment options you choose and the terms of the policy. Some options carry a guaranteed minimum rate and others can lose value.',
      },
      {
        q: 'Can I change what I pay?',
        a: 'Usually, within limits set by the policy. The policy must hold enough value to cover its costs, so lower payments today can mean higher payments or less coverage later.',
      },
      {
        q: 'Can I take money out of the policy?',
        a: 'Many policies allow withdrawals or loans. These can reduce the death benefit and may be taxable, so review the effect before you decide.',
      },
    ],
  },
  'health-insurance': {
    photo: 'mother-daughter',
    related: [
      {
        slug: 'critical-illness-insurance',
        reason: 'Health plans pay for eligible expenses. Critical illness pays a lump sum you can use freely.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Covers lost income, which a health plan does not.',
      },
      {
        slug: 'group-benefits-insurance',
        reason: 'If you employ people, a group plan may cover you and your team together.',
      },
    ],
    faqs: [
      {
        q: 'What does OHIP leave out?',
        a: 'OHIP does not cover most prescriptions filled outside a hospital, dental care in a dentist’s office, or glasses and contact lenses. Coverage for eye exams depends on your age and health.',
      },
      {
        q: 'Will a pre-existing condition affect my application?',
        a: 'It can. Some plans ask health questions and may exclude a condition. Others accept you without health questions but offer more limited coverage. We can explain the difference before you apply.',
      },
      {
        q: 'I am leaving a job with benefits. When should I apply?',
        a: 'Contact us before your coverage ends, if you can. Some plans for people leaving a group plan do not ask health questions, but only within a short window after the group plan ends.',
      },
    ],
  },
  'critical-illness-insurance': {
    photo: 'garden-yoga',
    related: [
      {
        slug: 'disability-insurance',
        reason: 'Pays a monthly amount when you cannot work, including for conditions critical illness does not cover.',
      },
      {
        slug: 'term-life-insurance',
        reason: 'Protects your family if an illness is not survived.',
      },
      {
        slug: 'health-insurance',
        reason: 'Helps with day-to-day costs such as prescriptions and therapy.',
      },
    ],
    faqs: [
      {
        q: 'Which conditions are covered?',
        a: 'It varies by policy. Many cover cancer, heart attack and stroke, and some cover a longer list. Each condition has a specific definition in the policy that must be met.',
      },
      {
        q: 'When is the benefit paid?',
        a: 'After the insurer confirms the diagnosis meets the policy definition and any survival period has passed. The survival period is often 30 days, but check your policy.',
      },
      {
        q: 'Do I have to spend the money on medical care?',
        a: 'No. You decide how to use it. People often use it for travel to treatment, household bills or time away from work.',
      },
      {
        q: 'What is a return-of-premium option?',
        a: 'It is an optional feature on some plans that refunds eligible premiums if you do not make a claim, under conditions set by the policy. It adds to the cost.',
      },
    ],
  },
  'disability-insurance': {
    photo: 'delivery-van',
    related: [
      {
        slug: 'critical-illness-insurance',
        reason: 'Adds a lump sum for a serious diagnosis, even if you return to work soon after.',
      },
      {
        slug: 'health-insurance',
        reason: 'Helps with therapy and prescription costs while you recover.',
      },
      {
        slug: 'business-insurance',
        reason: 'Protects the company itself if an owner cannot work.',
      },
    ],
    faqs: [
      {
        q: 'What is a waiting period?',
        a: 'It is the time between becoming disabled and the first benefit payment. A longer waiting period usually lowers the premium, so many people match it to their emergency savings.',
      },
      {
        q: 'What does "own occupation" mean?',
        a: 'Under an own-occupation definition, you may qualify if you cannot do your own job, even if you could do a different one. Other definitions are stricter. The wording matters, so we go through it with you.',
      },
      {
        q: 'I already have coverage at work. Do I need more?',
        a: 'Perhaps not. Check how much of your income the plan replaces, how long it pays and whether it ends if you leave. We can help you compare that with what you spend each month.',
      },
      {
        q: 'Are the benefits taxable?',
        a: 'It usually depends on who paid the premiums. Benefits from a policy you paid for yourself are generally not taxable. Benefits from an employer-paid plan often are. Confirm with a tax adviser.',
      },
    ],
  },
  'funeral-insurance': {
    photo: 'senior-talk',
    related: [
      {
        slug: 'term-life-insurance',
        reason: 'A better fit if your family would also need to replace your income.',
      },
      {
        slug: 'universal-life-insurance',
        reason: 'Offers larger permanent coverage for estate planning.',
      },
    ],
    faqs: [
      {
        q: 'What can the benefit be used for?',
        a: 'The beneficiary can use it for any purpose, including funeral, burial or cremation costs and outstanding bills.',
      },
      {
        q: 'Will I need a medical exam?',
        a: 'Often not. Many plans ask a short set of health questions, and some ask none. Plans without health questions usually have a waiting period before the full benefit applies.',
      },
      {
        q: 'Is this the same as prepaying a funeral home?',
        a: 'No. A prepaid arrangement is a contract with a funeral provider for specific services. Insurance pays money to your beneficiary, who chooses how to use it.',
      },
    ],
  },
  'group-benefits-insurance': {
    photo: 'team-meeting',
    related: [
      {
        slug: 'business-insurance',
        reason: 'Benefits support your staff. Business coverage protects the company itself.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Owners and higher earners sometimes need more than a group plan replaces.',
      },
      {
        slug: 'health-insurance',
        reason: 'An individual plan may suit you better if you work alone.',
      },
    ],
    faqs: [
      {
        q: 'How many employees do I need?',
        a: 'Minimums vary by insurer. Some plans are designed for very small teams, so it is worth asking even if you have only a few employees.',
      },
      {
        q: 'What is a Health Spending Account?',
        a: 'It is an amount the employer sets aside for each employee to claim eligible health and dental expenses. It can stand alone or sit beside an insured plan.',
      },
      {
        q: 'Do employees have to share the cost?',
        a: 'That is your choice. The business can pay all of it, share it with employees, or have employees pay for certain benefits. The choice can affect how benefits are taxed.',
      },
      {
        q: 'Can the plan change as we grow?',
        a: 'Yes. Plans are normally reviewed at renewal, and you can adjust coverage as your team and budget change.',
      },
    ],
  },
  'business-insurance': {
    photo: 'shop-owner',
    related: [
      {
        slug: 'group-benefits-insurance',
        reason: 'Look after the team that keeps the business running.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Protects an owner’s personal income during an illness or injury.',
      },
      {
        slug: 'universal-life-insurance',
        reason: 'Permanent coverage can fund long-term succession plans.',
      },
    ],
    faqs: [
      {
        q: 'What is a buy-sell agreement?',
        a: 'It is a legal agreement on what happens to an owner’s share if they die, become disabled or leave. Insurance can provide the money for the remaining owners to buy that share. A lawyer should draft the agreement.',
      },
      {
        q: 'Who counts as a key person?',
        a: 'Anyone whose absence would seriously hurt the business, such as a founder, a lead salesperson or a specialist who is hard to replace.',
      },
      {
        q: 'Does this cover my building, equipment or liability?',
        a: 'This page describes coverage for the people in the business. Property and liability are separate types of insurance. Tell us what you need and we will explain what we can arrange.',
      },
    ],
  },
  'pet-insurance': {
    photo: 'puppies',
    related: [
      {
        slug: 'home-insurance',
        reason: 'Your home policy may include personal liability that applies to your pet. Check the wording.',
      },
      {
        slug: 'health-insurance',
        reason: 'Plan for your own out-of-pocket costs as well.',
      },
    ],
    faqs: [
      {
        q: 'Are pre-existing conditions covered?',
        a: 'Generally not. Conditions your pet had before the policy started are usually excluded, which is one reason people insure pets while they are young.',
      },
      {
        q: 'How do claims work?',
        a: 'With most plans you pay the vet, send in the invoice and receive the eligible amount back, less any deductible and your share of the cost.',
      },
      {
        q: 'Is there a waiting period?',
        a: 'Usually, yes. Most plans have a short period after the start date before accident or illness coverage begins.',
      },
    ],
  },
  'home-insurance': {
    photo: 'couple-house',
    related: [
      {
        slug: 'auto-insurance',
        reason: 'Some insurers offer a discount when you place home and auto together.',
      },
      {
        slug: 'term-life-insurance',
        reason: 'Home insurance protects the building. Life insurance can protect the mortgage payments.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Helps you keep up with housing costs if you cannot work.',
      },
    ],
    faqs: [
      {
        q: 'Is home insurance mandatory in Ontario?',
        a: 'The law does not require it, but mortgage lenders normally do. Many landlords also ask tenants to carry their own policy.',
      },
      {
        q: 'Does it cover flooding?',
        a: 'Not always. Sewer backup and overland flooding are often optional additions. Check your policy and ask us about any gap.',
      },
      {
        q: 'I own a condo. Doesn’t the condo corporation insure it?',
        a: 'The corporation insures the building and common areas. You usually need your own policy for your belongings, any upgrades to the unit and your personal liability.',
      },
      {
        q: 'Do tenants need insurance?',
        a: 'Your landlord’s policy does not cover your belongings or your liability. A tenant policy can cover both, along with extra living costs after a covered loss.',
      },
    ],
  },
  'auto-insurance': {
    photo: 'road',
    related: [
      {
        slug: 'home-insurance',
        reason: 'Placing both together may qualify for a discount.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Adds income protection beyond the benefits in your auto policy.',
      },
    ],
    faqs: [
      {
        q: 'What coverage is mandatory in Ontario?',
        a: 'Every policy must include third-party liability, uninsured automobile coverage and core accident benefits: medical, rehabilitation and attendant care. Direct compensation for property damage is also standard, though drivers can choose to opt out of it.',
      },
      {
        q: 'What changed in July 2026?',
        a: 'Since July 1, 2026, accident benefits other than medical, rehabilitation and attendant care are optional in Ontario. Check which ones your policy includes, such as income replacement, before you renew.',
      },
      {
        q: 'I am new to Canada. Does my driving history count?',
        a: 'It can. Some insurers consider driving experience from other countries if you can document it. Bring a letter of experience or driving record if you have one.',
      },
      {
        q: 'Do I need collision and comprehensive?',
        a: 'They are optional by law. A lender or leasing company may require them, and they are worth considering if you could not easily replace the vehicle.',
      },
    ],
  },
};
