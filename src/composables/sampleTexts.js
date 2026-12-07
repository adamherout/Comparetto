// TEMPORARY test fixtures for the admin panel.

export const SAMPLE_TEXTS = [
  {
    id: 'robot',
    name: 'Prose — heavy rewrite',
    left: `In the heart of a bustling, neon-lit city lived a small, silver robot named Byte. Byte was specifically programmed to organize the massive, labyrinthine library of the Grand Archivist. Every morning, precisely at dawn, Byte would roll through the towering aisles. It scanned dusty spines, aligned the ancient leather tomes, and ensured every single book was in its perfect, mathematically calculated place. The library was always silent, save for the gentle whir of Byte's internal cooling fan and the soft clicking of its metallic treads.

One Tuesday, while cataloging a forgotten section on celestial mechanics, Byte discovered a book that did not possess a barcode. This was highly unusual. The book was bound in deep crimson velvet and smelled faintly of ozone. Byte's optical sensors flared blue as it attempted to scan the cover, but the system returned a glaring "Error 404: Entity Not Found" message. It was a simple life before this moment, but Byte suddenly felt a strange sensation in its logic circuits. It carefully placed the anomaly into its secure storage compartment and decided to investigate further after the daily maintenance cycle.

That night, when the lanterns had dimmed and the Archivist had retired to the upper floors, Byte opened the book for the first time. The pages were blank. Byte turned them one by one, slowly at first and then rapidly, searching for a single mark, a watermark, a printer's signature, anything at all. There was nothing. The paper was heavy and slightly warm, as though it had recently been held. Byte ran a spectral analysis and found traces of an ink that had no entry in any database it could reach.

By the fourth hour of the night cycle, Byte had filled seventeen diagnostic logs with observations and had reached no conclusion whatsoever. It considered reporting the object to the Archivist in the morning, as protocol clearly required. Instead, for reasons it could not name and did not attempt to justify, it returned the book to its compartment, closed the panel, and resumed its rounds as though nothing had happened at all.`,
    right: `In the center of a very bustling, neon-lit metropolis lived a tiny, silver robot named Byte. Byte was explicitly programmed to carefully organize the infinite, labyrinthine library of the Grand Archivist. Every morning, right at sunrise, Byte would roll through the long, towering aisles. It scanned old spines, aligned the fragile leather tomes, and made sure every book was in its proper place. The library was completely peaceful, save for the soft hum of Byte's motor and the clicking of its treads.

One Thursday, while cataloging a restricted section on quantum mechanics, Byte discovered a strange volume that did not have a standard barcode. This was unprecedented. The book was bound in dark purple velvet and smelled strongly of ozone and old paper. Byte's optical sensors flashed red as it tried to analyze the cover, but the main database returned a blinking "Error: Unregistered Artifact" warning. It was a predictable existence before this incident, but Byte suddenly experienced an unexpected anomaly in its processing core. It securely locked the strange book into its hidden compartment and resolved to analyze it in secret before the nightly reboot.

That night, once the lanterns had gone out and the Archivist had withdrawn to the upper floors, Byte opened the volume for the first time. Every page was empty. Byte turned them one after another, carefully at first and then frantically, hunting for a single mark, a watermark, a binder's signature, anything whatsoever. There was nothing there. The paper felt heavy and faintly warm, as if someone had been holding it moments earlier. Byte performed a spectral analysis and detected traces of an ink with no entry in any archive it could query.

By the fourth hour of the night cycle, Byte had filled twenty-three diagnostic logs with observations and had arrived at no conclusion at all. It weighed reporting the object to the Archivist at sunrise, exactly as protocol demanded. Instead, for reasons it could not articulate and made no attempt to justify, it slid the volume back into its compartment, sealed the panel, and continued its rounds as though nothing whatsoever had occurred.`
  },
  {
    id: 'grouping',
    name: 'Grouping — one word to many',
    left: `The solution was clever and the team was happy.
She ran quickly to the door and knocked twice.
The colour of the config file was wrong.
He was sad about the result of the vote.
The meeting was short but the agenda was long.
They finished the work early on Friday afternoon.
The new feature is fast and the users like it.
We should buy a car before the winter arrives.
The report was unclear about the second finding.
It began to rain so we went inside the cafe.
The old bridge was closed for repairs last year.
Her answer surprised everyone in the room.`,
    right: `The solution was very smart indeed and the team was happy.
She sprinted to the door and knocked twice.
The colour of the configuration file was wrong.
He was deeply disappointed about the outcome of the vote.
The meeting was brief but the agenda was extremely long.
They completed the work ahead of schedule on Friday afternoon.
The new feature is remarkably quick and the users like it.
We should purchase a vehicle before the winter arrives.
The report was ambiguous about the second finding.
It started to pour so we retreated inside the cafe.
The ancient stone bridge was shut for repairs last year.
Her response astonished absolutely everyone in the room.`
  },
  {
    id: 'typos',
    name: 'Typos — single characters',
    left: `Recieve the paramter and seperate the vaules.
The algorithm is defintely correct.
Please chekc the lenght of the recieved array.
This functoin returns an inteter, not a sting.
The databse connection was not sucessful.
We need to seperate the enviroment variables.
The occurence of this error is intermitent.
Make sure the indentaion is consistant.
The documnetation mentions a diferent default.
Accomodate the aditional paramters in the schema.`,
    right: `Receive the parameter and separate the values.
The algorithm is definitely correct.
Please check the length of the received array.
This function returns an integer, not a string.
The database connection was not successful.
We need to separate the environment variables.
The occurrence of this error is intermittent.
Make sure the indentation is consistent.
The documentation mentions a different default.
Accommodate the additional parameters in the schema.`
  },
  {
    id: 'insert-delete',
    name: 'Pure insertions and deletions',
    left: `First line stays exactly as it is.
This whole line disappears without a trace.
This one also disappears, right after it.
A line in the middle that stays put.
Another paragraph that survives the edit unchanged.

This entire block is removed from the document.
It spans two lines and neither one survives.

The closing section remains identical.
Last line stays.`,
    right: `First line stays exactly as it is.
A line in the middle that stays put.
A brand new line arrives here, in the middle.
Another paragraph that survives the edit unchanged.

The closing section remains identical.
Last line stays.
A brand new line arrives at the end.
And then a second new line after that one.`
  },
  {
    id: 'identical',
    name: 'Identical — no changes',
    left: `Nothing has changed between these two panels.
Both sides are exactly the same, word for word.

This fixture exists to confirm that a document with no
differences renders as plain text, that the patch export
reports nothing to export, and that hovering does not
offer a change where none exists.

The final line is also identical.`,
    right: `Nothing has changed between these two panels.
Both sides are exactly the same, word for word.

This fixture exists to confirm that a document with no
differences renders as plain text, that the patch export
reports nothing to export, and that hovering does not
offer a change where none exists.

The final line is also identical.`
  },
  {
    id: 'latex',
    name: 'LaTeX — paper review',
    left: `\\section{Overall Response} All three reviewers independently describe the central idea as novel, fresh, interesting, or clever. We consider this convergence particularly important because the primary goal of this paper is not to report a marginal gain.

\\subsection{On the Evaluation} Reviewer 2 notes that our evaluation covers only three datasets. We agree that this is a limitation. However, we would point out that each dataset was selected to represent a distinct regime, and that adding a fourth similar dataset would not meaningfully strengthen the argument.

\\subsection{On Reproducibility} We have released the full source code, the preprocessing scripts, and the exact random seeds used for every reported run. The supplementary material contains a single command that reproduces every table in the paper.

\\paragraph{Minor corrections.} We have fixed the inconsistent notation in Section 3, corrected the typo in Equation 7, and added the missing citation noted by Reviewer 1.`,
    right: `\\section{Overall Response} All three reviewers independently describe the central idea as novel, fresh, interesting, or very smart. We consider this convergence especially important because the main goal of this paper is not to report a marginal improvement.

\\subsection{On the Evaluation} Reviewer 2 observes that our evaluation spans only three datasets. We concede that this is a genuine limitation. We would note, however, that every dataset was chosen to represent a distinct regime, and that including a fourth comparable dataset would not substantially strengthen the argument.

\\subsection{On Reproducibility} We have published the complete source code, the preprocessing scripts, and the precise random seeds used for each reported run. The supplementary material now includes a single command that regenerates every table and figure in the paper.

\\paragraph{Minor corrections.} We have corrected the inconsistent notation in Section 3, fixed the typo in Equation 7, and added the missing citation identified by Reviewer 1.`
  },
    {
    id: 'long',
    name: 'Long document — about three pages',
    left: `Remote Work Policy

1. Purpose

This document sets out the conditions under which employees of Northwind Analytics may carry out their duties from a location other than a company office. It replaces the interim guidance circulated in March and applies to all permanent staff, regardless of department or seniority.

2. Eligibility

Any employee who has completed their probationary period is eligible to request remote work. Requests should be made to the employee's direct manager, who will consider the nature of the role, the employee's recent performance, and the needs of the wider team. A decision will normally be given within ten working days.

Employees still within their probationary period may work remotely on an occasional basis, but should expect to spend the majority of their time in the office so that they can be properly supported during the early weeks.

3. Working Hours

Core hours are from 10:00 to 16:00 in the employee's local time zone. Staff are expected to be reachable during this window. Outside of core hours, employees may arrange their working day as they see fit, provided their contracted hours are met and their commitments to colleagues are honoured.

Managers should avoid scheduling meetings outside core hours unless there is a clear reason to do so. Where a team spans several time zones, the burden of inconvenient meeting times should be shared fairly rather than always falling on the same people.

4. Equipment and Expenses

The company will supply a laptop and, on request, a monitor, keyboard and mouse for home use. Employees are responsible for providing a suitable desk and chair, although a one-off contribution towards furniture may be claimed in the first year of remote working.

Internet costs are not reimbursed. Mobile phone costs are reimbursed only where a company number is in use. All equipment remains the property of the company and must be returned when employment ends.

5. Information Security

Company data must not be stored on personal devices. Employees working remotely must use the company VPN when accessing internal systems, and must ensure that their home network is protected by a password. Screens should be locked whenever the employee steps away, including at home.

Working from public spaces such as cafes, libraries and airports is permitted, but employees should take reasonable care that confidential material is not visible to others, and should avoid joining calls where sensitive matters will be discussed.

6. Working from Abroad

Employees may work from another country for up to twenty working days per calendar year. Longer arrangements require approval from both the employee's manager and the people team, as they may carry tax and immigration consequences for the company as well as the individual.

Notice of at least three weeks should be given before any period of work abroad, together with the dates and the country concerned.

7. Health and Safety

The company's duty of care extends to employees working from home. Before starting a remote arrangement, each employee must complete the short workstation assessment available on the intranet. The assessment covers the position of the screen, the height of the chair and desk, lighting, and the safe routing of cables.

Where the assessment identifies a problem that cannot be solved with the equipment already provided, the employee should contact the facilities team, who will arrange a suitable solution. Accidents or injuries that occur while working must be reported in the same way as they would be in the office.

8. Communication and Availability

Employees working remotely should keep their status in the company chat tool up to date, so that colleagues can see at a glance whether they are available, in a meeting or away. Messages received during core hours should normally be acknowledged within two hours, even if a full answer will take longer.

Email remains the preferred channel for anything that needs a written record, such as decisions, approvals and requests to other departments. Quick questions are better suited to chat, and anything that has gone back and forth more than three times is usually better settled in a short call.

Employees are not expected to read or answer messages outside their working hours. Managers should be mindful of this when sending messages late in the evening, and may wish to schedule them to arrive the following morning instead.

9. Meetings and Collaboration

Every meeting should have a clear purpose and, where possible, a written agenda shared in advance. Meetings with remote participants should be run as if everyone were remote: each person joins from their own device, so that those at home are not left listening to a room full of people around a single microphone.

Cameras are encouraged but not required. Employees who prefer to keep their camera off for part of a meeting may do so without needing to give a reason. Recordings may only be made with the agreement of everyone present, and must be deleted after ninety days.

Teams are encouraged to meet in person at least once a quarter. The company will cover reasonable travel and accommodation costs for these gatherings, provided they have been agreed in advance with the department head.

10. Performance and Development

Remote employees are assessed against the same objectives and in the same review cycle as their colleagues in the office. Managers should judge performance by the outcomes achieved rather than by the hours an employee is seen to be online.

Each employee should have a one-to-one conversation with their manager at least every two weeks. These conversations are an opportunity to discuss workload, progress and any obstacles, and should not be cancelled except in exceptional circumstances.

Training and development opportunities must be offered equally to remote and office-based staff. Where a course is only available in person, the company will cover the cost of travel to attend it.

11. Wellbeing

Working from home can make it harder to separate work from the rest of life. Employees are encouraged to take regular breaks away from the screen, to finish work at a consistent time, and to take their full annual leave entitlement.

The employee assistance programme is available to all staff, including those who work remotely. It offers confidential advice on matters such as stress, finances and family circumstances, and can be reached by telephone at any hour.

12. Office Attendance and Desk Booking

Employees with a remote arrangement remain welcome in the office at any time. Desks are allocated through the booking system, and should be reserved at least one working day in advance so that the facilities team can plan for the number of people expected.

Lockers are available on the ground floor for employees who do not have a permanent desk. They are allocated on a first-come, first-served basis and must be emptied at the end of each week.

Some teams may agree on fixed days when everyone is expected in the office. Such arrangements should be written down, reviewed every six months, and take account of employees with caring responsibilities or long journeys.

13. Data Protection and Privacy

Personal data about customers or colleagues must only be processed on company systems. Printed documents containing personal data should be avoided at home; where printing is unavoidable, the documents must be kept out of sight and shredded once they are no longer needed.

The company does not monitor employees through their webcams or record their keystrokes. Activity on company systems is logged for security purposes only, and these logs are not used to assess individual performance.

14. Insurance

Most home insurance policies cover working from home without any change, but employees are advised to check with their insurer and to inform them of the arrangement if required. Company equipment is covered by the company's own insurance while it is at the employee's home.

Employees should take sensible precautions to protect company equipment, such as not leaving a laptop visible in a parked car. Loss or theft must be reported to the IT team as soon as it is discovered.

15. Travel to the Office

Remote employees who are asked to attend the office on a day they would normally work from home may claim the cost of the journey, provided the request came from the company rather than the employee. Journeys the employee chooses to make are not reimbursed.

The usual travel policy applies to all claims, including the requirement to use the most economical reasonable option and to submit receipts within one month.

16. Ending a Remote Arrangement

Either the employee or the company may end a remote arrangement by giving notice. The employee should give at least one month's notice; the company will give at least two months' notice, except where the arrangement is ended because of a serious breach of this policy.

Where an arrangement ends, the company will work with the employee to agree a reasonable timetable for the return to the office, taking into account any changes the employee may have made to their personal circumstances in reliance on the arrangement.

17. Exceptions

Some roles cannot be carried out remotely, such as those that require handling physical stock, operating equipment on site or receiving visitors. Employees in these roles may still request occasional remote days for tasks that do not depend on being present, such as training or report writing.

Requests that fall outside this policy may be put to the people team, who will consider each case on its merits.

18. Responsibilities

Employees are responsible for following this policy, keeping their workstation safe, and raising any problems promptly. Managers are responsible for applying the policy fairly and consistently across their teams. The people team is responsible for maintaining the policy and for answering questions about how it applies.

19. Review

This policy will be reviewed annually. Suggestions for amendment may be sent to the people team at any time and will be considered at the next review.`,
    right: `Remote Work Policy

1. Purpose

This document establishes the conditions under which employees of Northwind Analytics may perform their duties from a location other than a company office. It supersedes the interim guidance circulated in March and applies to all permanent staff, irrespective of department or seniority.

2. Eligibility

Any employee who has finished their probationary period may request remote work. Requests should be submitted to the employee's direct manager, who will take into account the nature of the role, the employee's recent performance, and the needs of the wider team. A decision will ordinarily be provided within five working days.

Employees still within their probationary period may work remotely on an occasional basis, but should expect to spend most of their time in the office so that they can be properly supported during the early weeks.

3. Working Hours

Core hours run from 10:00 to 15:00 in the employee's local time zone. Staff are expected to be contactable during this window. Outside core hours, employees may organise their working day as they prefer, provided their contracted hours are met and their commitments to colleagues are honoured.

Managers should refrain from scheduling meetings outside core hours unless there is a compelling reason to do so. Where a team spans several time zones, the burden of awkward meeting times should be distributed fairly rather than falling repeatedly on the same people.

4. Equipment and Expenses

The company will provide a laptop and, on request, a monitor, keyboard and mouse for home use. Employees are responsible for supplying a suitable desk and chair, although a one-off contribution towards furniture may be claimed in the first year of remote working.

Internet costs are not reimbursed. Mobile phone costs are reimbursed only where a company number is in use. All equipment remains company property and must be returned when employment ends.

5. Information Security

Company data must never be stored on personal devices. Employees working remotely must use the company VPN when accessing internal systems, and must ensure that their home network is secured with a strong password. Screens should be locked whenever the employee steps away, including at home.

Working from public spaces such as cafes, libraries and airports is permitted, but employees should take reasonable care that confidential material is not visible to others, and should avoid joining calls on which sensitive matters will be discussed.

6. Working from Abroad

Employees may work from another country for up to thirty working days per calendar year. Longer arrangements need approval from both the employee's manager and the people team, since they may carry tax and immigration consequences for the company as well as the individual.

Notice of at least four weeks should be given before any period of work abroad, together with the dates and the country concerned.

7. Health and Safety

The company's duty of care extends to employees working from home. Before starting a remote arrangement, each employee must complete the brief workstation assessment available on the intranet. The assessment covers the position of the screen, the height of the chair and desk, lighting, and the safe routing of cables.

Where the assessment identifies a problem that cannot be solved with the equipment already provided, the employee should contact the facilities team, who will organise a suitable solution. Accidents or injuries that occur while working must be reported in the same way as they would be in the office.

8. Communication and Availability

Employees working remotely should keep their status in the company chat tool up to date, so that colleagues can see at a glance whether they are available, in a meeting or away. Messages received during core hours should normally be acknowledged within one hour, even if a full answer will take longer.

Email remains the preferred channel for anything that needs a written record, such as decisions, approvals and requests to other departments. Short questions are better suited to chat, and anything that has gone back and forth more than three times is usually better settled in a short call.

Employees are not expected to read or answer messages outside their working hours. Managers should be mindful of this when sending messages late in the evening, and are encouraged to schedule them to arrive the following morning instead.

9. Meetings and Collaboration

Every meeting should have a clear purpose and, where possible, a written agenda shared in advance. Meetings with remote participants should be run as if everyone were remote: each person joins from their own device, so that those at home are not left listening to a room full of people around a single microphone.

Cameras are encouraged but not required. Employees who prefer to keep their camera off for part of a meeting may do so without needing to give a reason. Recordings may only be made with the agreement of everyone present, and must be deleted after sixty days.

Teams are encouraged to meet in person at least twice a year. The company will cover reasonable travel and accommodation costs for these gatherings, provided they have been agreed in advance with the department head.

10. Performance and Development

Remote employees are assessed against the same objectives and in the same review cycle as their colleagues in the office. Managers should judge performance by the outcomes achieved rather than by the hours an employee is seen to be online.

Each employee should have a one-to-one conversation with their manager at least every two weeks. These conversations are an opportunity to discuss workload, progress and any obstacles, and should not be cancelled except in exceptional circumstances.

Training and development opportunities must be offered equally to remote and office-based staff. Where a course is only available in person, the company will cover the cost of travel to attend it.

11. Wellbeing

Working from home can make it harder to separate work from the rest of life. Employees are encouraged to take regular breaks away from the screen, to finish work at a consistent time, and to take their full annual leave entitlement.

The employee assistance programme is available to all staff, including those who work remotely. It offers confidential advice on matters such as stress, finances and family circumstances, and can be reached by telephone at any hour.

In addition, every employee may take two wellbeing days each calendar year. These are separate from annual leave, may be taken at short notice, and do not require any explanation.

12. Office Attendance and Desk Booking

Employees with a remote arrangement remain welcome in the office at any time. Desks are allocated through the booking system, and should be reserved at least two working days in advance so that the facilities team can plan for the number of people expected.

Some teams may agree on fixed days when everyone is expected in the office. Such arrangements should be written down, reviewed every six months, and take account of employees with caring responsibilities or long journeys.

13. Data Protection and Privacy

Personal data about customers or colleagues must only be processed on company systems. Printed documents containing personal data should be avoided at home; where printing is unavoidable, the documents must be kept out of sight and shredded once they are no longer needed.

The company does not monitor employees through their webcams or record their keystrokes. Activity on company systems is logged for security purposes only, and these logs are not used to assess individual performance.

14. Insurance

Most home insurance policies cover working from home without any change, but employees are advised to check with their insurer and to inform them of the arrangement if required. Company equipment is covered by the company's own insurance while it is at the employee's home.

Employees should take sensible precautions to protect company equipment, such as not leaving a laptop visible in a parked car. Loss or theft must be reported to the IT team as soon as it is discovered.

15. Travel to the Office

Remote employees who are asked to attend the office on a day they would normally work from home may claim the cost of the journey, provided the request came from the company rather than the employee. Journeys the employee chooses to make are not reimbursed.

The usual travel policy applies to all claims, including the requirement to use the most economical reasonable option and to submit receipts within one month.

16. Ending a Remote Arrangement

Either the employee or the company may end a remote arrangement by giving notice. The employee should give at least four weeks' notice; the company will give at least three months' notice, except where the arrangement is ended because of a serious breach of this policy.

Where an arrangement ends, the company will work with the employee to agree a reasonable timetable for the return to the office, taking into account any changes the employee may have made to their personal circumstances in reliance on the arrangement.

17. Exceptions

Certain roles cannot be performed away from the office, for example those that involve handling physical stock, running equipment on site or welcoming visitors. Staff in such roles may nevertheless ask for occasional remote days for work that does not rely on being present, such as training courses or writing reports.

Requests that fall outside this policy may be put to the people team, who will consider each case on its merits.

18. Responsibilities

Employees are responsible for following this policy, keeping their workstation safe, and raising any problems promptly. Managers are responsible for applying the policy fairly and consistently across their teams. The people team is responsible for maintaining the policy and for answering questions about how it applies.

19. Review

This policy will be reviewed annually. Proposals for amendment may be sent to the people team at any time and will be considered at the next review.`
  },
  {
    id: 'invoice',
    name: 'Invoice check',
    left: `Faktúra č. 2026218

Dodávateľ: Hladký Legal s.r.o.
advokátska kancelária
Kutlíkova 17
Bratislava - mestská časť
Petržalka 851 02
IČO: 52 484 840
DIČ: 2121052131
Bankové spojenie:
Fio banka, a.s., pobočka
zahraničnej banky, IBAN:
SK5083300000002102831541
Registrácia: Obchodný
register, vedený Mestským
súdom Bratislava III, oddiel
Sro, vložka č. 138423/B

Konštantný symbol: 0308
Variabilný symbol: 2026218
Deň vystavenia: 27.10.2026
Deň splatnosti: 10.11.2026

Nie sme platcom DPH

Odberateľ: CMP Solutions s. r. o.
Južná trieda 1555/19
Košice - mestská časť Juh
040 01
IČO: 57 968 071
Registrácia: Obchodný
register, vedený Mestským
súdom Košice, oddiel Sro,
vložka č. 67908/V

V súlade s § 24 ods. 3 zákona o advokácii Vám fakturujem zmluvnú odmenu
advokáta za poskytnuté právne služby, spočívajúce v príprave dokumentácie
k založeniu spoločnosti, komunikácii s notárskym úradom, podaní návrhu na zápis
zmien o spoločnosti do obchodného registra prostredníctvom notára a zastupovaní
v konaní,
spolu vo výške 150,- EUR

Hladký Legal s.r.o.
JUDr. Juraj Hladký
advokát a konateľ`,
    right: `Faktúra č. 2026218

Dodávateľ: Hladký Legal s.r.o.
advokátska kancelária
Kutlíkova 17
Bratislava - mestská časť
Petržalka 851 02
IČO: 52 484 850
DIČ: 2121052131
Bankové spojenie:
Fio banka, a.s., pobočka
zahraničnej banky, IBAN:
SK5083300000002102831541
Registrácia: Obchodný
register, vedený Mestským
súdom Bratislava III, oddiel
Sro, vložka č. 138423/B

Konštantný symbol: 0308
Variabilný symbol: 2026218
Deň vystavenia: 27.10.2026
Deň splatnosti: 10.11.2026

Nie sme platcom DPH

Odberateľ: CMP Solutions s. r. o.
Južná trieda 1555/29
Košice - mestská časť Juh
040 01
IČO: 57 969 071
Registrácia: Obchodný
register, vedený Mestským
súdom Košice, oddiel Sro,
vložka č. 67908/V

V súlade s § 24 ods. 3 zákona o advokácii Vám fakturujem zmluvnú odmenu
advokáta za poskytnuté právne služby, spočívajúce v príprave dokumentácie
k založeniu spoločnosti, komunikácii s notárskym úradom, podaní návrhu na zápis
zmien o spoločnosti do obchodného registra prostredníctvom notára a zastupovaní
v konaní,
spolu vo výške 165,- EUR

Hladký Legal s.r.o.
JUDr. Juraj Hladký
advokát a konateľ`
  }
]