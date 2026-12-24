# Review pack for subject experts

This file is generated from the simulation content files. Do not edit it by hand: run `npm run review-pack` after changing content.

## How to review

- Everything a learner can see or be scored on is listed below, one line per item, each with a reference such as `CP-D3b`.
- **All figures, rules and consequences were written as illustrative placeholders by a non-expert. None is an industry standard.** Please check each line.
- For each line, write **OK**, or the correction, in the last column. The spreadsheet version (`review-pack.csv`) or the on-screen version (`review.html`) may be easier to fill in.
- You do not need to read any code. To see a line in context, play the simulation.
- General questions are listed in `docs/assumptions.md`.


---

# Construction project manager

Version 0.1 · Status: **needs SME review** · 112 lines to review

> The project, every figure and every consequence below were written as illustrative placeholders by a non-expert. None is an industry standard. A subject expert must check all of them.

## Setting and assumptions

The made-up project the learner works on. Check that it is believable and suitable for the programme.

| Ref | Item | What the simulation says | SME verdict |
| --- | --- | --- | --- |
| CP-A1 | Purpose | Learners run a building project over six stages and see how planning, procurement, resource and risk decisions shape cost, time and quality. |  |
| CP-A2 | Programme it supports | Advanced Construction Management (with IIT Jammu). Programme confirmed by Vignesh on 2026-12-24. Module and learning outcomes still to come. |  |
| CP-A3 | Lead text | Run the construction of a three-storey training centre from the first week to handover. Your early decisions will come back later. |  |
| CP-A4 | Learner role | You are the project manager for the contractor building the Riverbend Skills Centre, a made-up three-storey concrete-framed building. The client wants it open in 48 weeks. You decide how the work is planned, bought, staffed and protected against risk. |  |
| CP-A5 | Fact: Budget | ₹ 1,000 lakh (₹ 10 crore, illustrative) |  |
| CP-A6 | Fact: Programme | 48 weeks (Start on site to handover) |  |
| CP-A7 | Fact: Stages | 6 (2 to 3 decisions in each) |  |

## Measures and scoring

How the learner is scored. A value at "full marks" or better scores 100 for that measure; at "zero marks" or worse it scores 0; in between is a straight line. The overall score is the weighted average.

| Ref | Measure | Starts at | Plan | Full marks at | Zero marks at | Weight | SME verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CP-M1 | Forecast cost | ₹ 1,000 lakh | ₹ 1,000 lakh | ₹ 1,010 lakh | ₹ 1,120 lakh | 1 |  |
| CP-M2 | Forecast duration | 48 weeks | 48 weeks | 48 weeks | 60 weeks | 1 |  |
| CP-M3 | Quality | 75 / 100 | 75 / 100 | 85 / 100 | 50 / 100 | 1 |  |

## Score bands

The headline the learner sees for their overall score.

| Ref | Overall score from | Headline | Text | SME verdict |
| --- | --- | --- | --- | --- |
| CP-B1 | 80 | A well-managed project | You delivered close to budget and programme at good quality. You spent small, known amounts early to avoid large, uncertain costs later. |  |
| CP-B2 | 60 | Delivered, with some scars | The building is handed over and works, but a few decisions cost more than they saved. The sections below show which ones. |  |
| CP-B3 | 35 | A difficult project | The project finished late or over budget, or both. Most of the trouble traces back to a small number of early choices. |  |
| CP-B4 | 0 | A project in trouble | Savings and shortcuts taken early came back as delay, rework and extra cost. Read the links between your choices and the events below, then try again. |  |

## Decisions: Planning and mobilisation

The contract is signed and the site is yours. Before any work starts you set the programme, decide how to handle risk, and place the first big order.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D1a | [Schedule] How do you build the baseline programme? — The contract period is 48 weeks. Excavation and foundations will run into the monsoon. | Aggressive programme with no spare time — Shows the client a 46-week finish. Every activity must go exactly to plan. | Time −2 weeks | You issue a 46-week programme. The client is pleased. There is no spare time anywhere in it. Feedback: A programme with no float looks good on day one, but any delay to any activity now delays the whole project. |  |
| CP-D1b | 〃 | 48 weeks with spare time on weather-exposed work — Keeps the contract date and builds float into the activities most likely to slip. | none | You issue a 48-week programme with float placed on excavation, foundations and the roof. Feedback: Placing float where delay is most likely lets the programme absorb a problem without moving the finish date. |  |
| CP-D1c | 〃 | Ask the client for 50 weeks — Adds two weeks to every forecast, with float throughout. | Time +2 weeks | The client reluctantly accepts a 50-week forecast. Feedback: This is safe but gives away two weeks before anything has gone wrong. Targeted float protects the date at a lower price. |  |
| CP-D2a | [Risk] How will you manage risk on this project? — The team is experienced and keen to get started. | Run a risk workshop and keep a risk register — Costs about ₹ 3 lakh in staff time. The team lists risks, owners and back-up plans, and reviews them monthly. | Cost +₹ 3 lakh | The workshop lists 24 risks. Late steel, monsoon flooding and a labour shortage at festival time are near the top, each with an owner and a back-up plan. Feedback: A risk register does not stop events from happening. It means you have already decided what to do when they do, which gives you more options later. |  |
| CP-D2b | 〃 | Rely on the team's experience — No cost. Deal with problems as they come up. | none | No formal risk planning is done. The team gets on with mobilisation. Feedback: Experience helps, but without a written plan nobody owns each risk and no back-up options are prepared in advance. |  |
| CP-D3a | [Procurement] Who supplies the reinforcement steel? — Steel is needed from week 12 and all structural work depends on it. Three quotes are on your desk. | The lowest bidder, a supplier new to you — Saves ₹ 8 lakh. They have not supplied a project of this size before. | Cost −₹ 8 lakh | You place the full order with the lowest bidder and book the saving. Feedback: Choosing on price alone for an item that everything depends on moved a large schedule risk onto the project in exchange for a small saving. |  |
| CP-D3b | 〃 | An established supplier with a delivery guarantee — At the budgeted price. They have supplied your last three projects. | none | You place the order at the budgeted price with agreed delivery dates. Feedback: For an item on the critical path, proven delivery matters more than the lowest price. |  |
| CP-D3c | 〃 | Split the order between two suppliers — Costs ₹ 4 lakh more because each order is smaller. | Cost +₹ 4 lakh | You split the order 60/40 between the established supplier and the lowest bidder. Feedback: Splitting an order costs a little more but means one supplier's problem cannot stop the whole job. |  |

## Decisions: Excavation and foundations

The site is cleared and excavation begins. The weather forecast shows the monsoon arriving within three weeks.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D4a | [Resources] How do you resource the excavation? — One excavator and crew are planned. The plant hire company can provide a second set. | One excavator and crew, as planned — No extra cost. | none | Excavation proceeds at the planned rate. Feedback: Keeping to the plan is reasonable. It leaves the excavation open for longer as the monsoon approaches. |  |
| CP-D4b | 〃 | Add a second excavator and crew — Costs ₹ 6 lakh. Should finish the dig a week earlier. | Cost +₹ 6 lakh, Time −1 week | With two machines the excavation finishes a week early. Feedback: Adding resources to an activity on the critical path bought time. This only works when the extra resource can actually work in parallel. |  |
| CP-D5a | [Risk] How do you prepare for the monsoon? — An open excavation can flood and its sides can slip. | Dewatering pumps on standby and slope protection — Costs ₹ 5 lakh whether or not it rains heavily. | Cost +₹ 5 lakh | Pumps are on site and the excavation sides are covered and drained. Feedback: You paid a known, small cost to limit an uncertain, larger one. That is the basic trade in risk mitigation. |  |
| CP-D5b | 〃 | Deal with rain if it comes — No cost now. | none | No special preparations are made. Feedback: Accepting a risk is a valid choice when the impact is small. Here the impact of a flooded excavation was not small. |  |
| CP-D6a | [Procurement] When do you order the lift and the air-conditioning plant? — They are not needed on site until week 36. The manufacturer quotes 20 weeks for delivery. A supplier hints that prices may drop next quarter. | Order now — At the budgeted price, with delivery booked for week 34. | none | The order is placed with delivery booked for week 34. Feedback: Long-lead items are ordered by counting back from the date they are needed, not when the work on site is about to start. |  |
| CP-D6b | 〃 | Wait a few months for a better price — Could save about ₹ 5 lakh. | Cost −₹ 5 lakh | You hold the order and pencil in the saving. Feedback: The saving was real but small. Waiting used up the delivery time the item needed. |  |

## Events and consequences: Excavation and foundations

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-E1a | Four days of heavy rain | (the learner chose "Dewatering pumps on standby and slope protection") AND (the learner chose "48 weeks with spare time on weather-exposed work" or the learner chose "Ask the client for 50 weeks") | The pumps keep the excavation dry and work restarts within a day. The spare time in your programme absorbs the lost days. | none |  |
| CP-E1b | 〃 | the learner chose "Dewatering pumps on standby and slope protection" | The pumps keep the excavation dry, but you lose working days and your programme has no spare time to absorb them. | Time +1 week |  |
| CP-E1c | 〃 | the learner chose "48 weeks with spare time on weather-exposed work" or the learner chose "Ask the client for 50 weeks" | The excavation floods. Pumps have to be hired at short notice and silt cleared out before work restarts. The spare time in your programme absorbs part of the delay. | Cost +₹ 8 lakh, Time +1 week |  |
| CP-E1d | 〃 | in every other case | The excavation floods and one side slips. Pumps are hired at short notice, the slipped soil is dug out again and the base is re-prepared. There is no spare time to absorb any of it. | Cost +₹ 14 lakh, Time +3 weeks, Quality −3 points |  |
| CP-E2a | News from the steel supplier | the learner chose "The lowest bidder, a supplier new to you" | Your new supplier has taken on more orders than its mill can roll. The first delivery will be three weeks late, and you have no other source. | none |  |
| CP-E2b | 〃 | the learner chose "Split the order between two suppliers" | The lowest bidder's deliveries are slipping. Your established supplier brings some of its deliveries forward, so only a few days are lost. | Time +1 week |  |
| CP-E2c | 〃 | in every other case | The first reinforcement delivery arrives on the agreed date. | none |  |

## Decisions: Structure

Foundations are complete. Now the concrete frame goes up floor by floor. This is the longest stage and sets the pace for everything after it.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D7a | [Procurement] The steel is three weeks late. What do you do? — The crew and formwork are on site and waiting. (Only asked when: the learner the event "News from the steel supplier" went this way: Your new supplier has taken on more orders than its mill can roll. The…) | Wait for the delivery — No extra purchase cost. The crew stands idle. | Cost +₹ 6 lakh, Time +3 weeks | The structure starts three weeks late. You pay the idle crew and the site running costs for those weeks. Feedback: Waiting avoided a premium but the delay itself cost money: site staff, plant and idle labour are paid for every week. |  |
| CP-D7b | 〃 | Buy the first floors' steel from a local stockist — A premium of about ₹ 10 lakh. About one week lost while it is arranged. | Cost +₹ 10 lakh, Time +1 week | Steel from the stockist arrives within a week and the structure starts. Feedback: You paid a premium to recover time. The saving from the cheapest supplier has mostly gone. |  |
| CP-D7c | 〃 | Call in the back-up supplier from your risk register — A premium of ₹ 7 lakh. Almost no time lost. (Only available when: the learner chose "Run a risk workshop and keep a risk register") | Cost +₹ 7 lakh | The back-up supplier you approved in the risk workshop delivers within days. Feedback: The risk register had already named this risk and lined up a response, so you had a cheaper and faster option than everyone else. |  |
| CP-D8a | [Schedule] How do you run the floor slab cycle? — With one set of formwork each floor takes about three weeks, because the formwork must stay in place until the concrete is strong enough. | One set of formwork, normal cycle — As planned. No extra cost. | none | Floors are cast on the planned cycle. Feedback: The planned cycle protects quality. It does nothing to recover time if you are behind. |  |
| CP-D8b | 〃 | Hire a second set of formwork — Costs ₹ 10 lakh. Work on the next floor can start while the last one gains strength. Saves about two weeks. | Cost +₹ 10 lakh, Time −2 weeks | With two sets, the crew moves up while the lower slab cures. The frame finishes two weeks sooner. Feedback: You shortened the schedule by adding resources, without shortening the time the concrete needs to gain strength. |  |
| CP-D8c | 〃 | Remove the formwork earlier than planned — No cost. Saves about two weeks. | Time −2 weeks | The formwork is struck early on each floor and the frame finishes two weeks sooner. Feedback: This saved time by cutting into the period the concrete needs to gain strength. That is a quality risk, not a free saving. |  |
| CP-D9a | [Quality] How is the concrete checked? — Concrete strength is confirmed by testing sample cubes from each pour. | Independent testing and a signed checklist before each pour — Costs ₹ 3 lakh. | Cost +₹ 3 lakh, Quality +4 points | An independent lab tests every pour and nothing is cast without a signed checklist. Feedback: Independent checks cost little compared with the cost of finding a structural problem after it is built over. |  |
| CP-D9b | 〃 | The concrete subcontractor checks its own work — No extra cost. | none | The subcontractor files its own test results. Feedback: When the same party does the work and checks it, problems tend to be found late or not at all. |  |

## Events and consequences: Structure

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-E3a | Test results on the first slab (Only happens when: the learner chose "Remove the formwork earlier than planned") | the learner chose "Independent testing and a signed checklist before each pour" | The independent lab reports that the first slab had not reached the required strength when its formwork was removed. You stop early removal at once and add temporary props. A week of the time you gained is lost and the first slab needs minor repairs, but serious damage is avoided. | Cost +₹ 2 lakh, Time +1 week, Quality −2 points |  |
| CP-E3b | 〃 | in every other case | The subcontractor's own results are filed without comment. Work continues at the faster pace. | none |  |
| CP-E4a | The client asks for a change | always | The client wants to turn two second-floor classrooms into a computer lab. That means extra floor boxes, more cooling and a heavier floor load in one bay. They ask you to "just get on with it". | none |  |

## Decisions: Envelope and services

The frame is up. External walls, windows and the roof go on while ducts, pipes and cables are installed inside. Several trades now share the same spaces.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D10a | [Budget] How do you handle the computer lab change? — Your estimate is ₹ 12 lakh of extra work and about a week. | Start the work now and agree the cost later — Keeps the client happy and avoids waiting. | Cost +₹ 12 lakh, Time +1 week | Work starts on a verbal instruction. You carry the ₹ 12 lakh for now and expect to recover it. Feedback: Doing changed work without a written instruction and agreed price puts the whole cost at your risk. |  |
| CP-D10b | 〃 | Price it, get a signed variation, then start — Takes about a week of paperwork before work starts. | Time +1 week | The client signs a variation order for ₹ 12 lakh and one extra week before any work starts. The budget and the contract date move with it. Feedback: Formal change control took a little time, but the client paid for the change and the agreed finish date moved with it. |  |
| CP-D10c | 〃 | Tell the client it is too late for changes — Protects the programme. | Quality −4 points | The client accepts the answer but is unhappy. The building will open without the lab they need. Feedback: Refusing protected time and cost, but the building no longer does what the client needs. A managed change is usually better than no change. |  |
| CP-D11a | [Resources] The festival season is four weeks away. What is your labour plan? — Many workers travel home for the festival and some do not return to the same site. | Pay a return bonus and arrange travel — Costs ₹ 6 lakh. | Cost +₹ 6 lakh | Workers are told of a bonus for returning on the agreed date, and return travel is booked. Feedback: You spent money to keep a trained crew. Replacing skilled workers mid-project costs both time and quality. |  |
| CP-D11b | 〃 | Re-plan the work around a smaller crew — No cost. Accept about one week of slower progress. | Time +1 week | Labour-heavy work is moved to before and after the festival. Progress slows for a week, as planned. Feedback: You accepted a small, planned delay instead of an unplanned larger one. |  |
| CP-D11c | 〃 | Carry on as normal — No cost. Most workers will probably come back. | none | No special arrangements are made. Feedback: A shortage that happens every year at the same time is a predictable risk. It needed a plan. |  |
| CP-D12a | [Risk] Ducts, pipes and cable trays must all fit above the ceilings. How do you coordinate them? — Each services subcontractor has its own drawings. | Hold a coordination workshop on a combined model before installation — Costs ₹ 4 lakh in design time. | Cost +₹ 4 lakh | The combined model shows eleven places where services hit each other or the structure. All are fixed on the drawings before installation starts. Feedback: Finding clashes on a model costs a design hour. Finding them on site costs materials, labour and days. |  |
| CP-D12b | 〃 | Let the trades sort it out on site — No cost now. The first trade in gets the space. | none | Each trade installs from its own drawings. Feedback: Without coordination, whichever trade installs first takes the space and the others must work around it or take it down. |  |

## Events and consequences: Envelope and services

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-E5a | Cracks in the floor slabs (Only happens when: (the learner chose "Remove the formwork earlier than planned") AND (NOT (the learner the event "Test results on the first slab" went this way: The independent lab reports that the first slab had not reached the re…))) | always | Cracks and visible sagging appear in two slabs where the formwork was removed early. The structural engineer orders an investigation and strengthening work before any finishes can go on. | Cost +₹ 18 lakh, Time +3 weeks, Quality −8 points |  |
| CP-E6a | After the festival | the learner chose "Pay a return bonus and arrange travel" | Almost the whole crew is back on the agreed date and work picks up where it stopped. | none |  |
| CP-E6b | 〃 | the learner chose "Re-plan the work around a smaller crew" | A third of the crew returns late, as you expected. The re-planned sequence means nothing critical was waiting for them. | none |  |
| CP-E6c | 〃 | in every other case | A third of the crew does not return. Replacements are hired at higher rates and need time to learn the job. Blockwork has to be redone in places. | Cost +₹ 5 lakh, Time +2 weeks, Quality −2 points |  |
| CP-E7a | Services installation above the ceilings | the learner chose "Hold a coordination workshop on a combined model before installation" | Ducts, pipes and trays go in as drawn. The trades do not get in each other's way. | none |  |
| CP-E7b | 〃 | in every other case | The main duct is installed first and blocks the route of the sprinkler pipes and a cable tray. At one point the duct does not fit under a beam at all. Sections are taken down and re-made, and the ceiling has to be lowered in the corridor. | Cost +₹ 14 lakh, Time +2 weeks, Quality −3 points |  |

## Decisions: Finishes

The building is weathertight. Plaster, floors, ceilings, doors and fittings go in. Check your forecast cost and duration above against the plan before you decide.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D13a | [Schedule] How do you manage the remaining programme? — The plan is 48 weeks. Compare it with your forecast duration at the top of the page. | Hold the current pace — No extra cost. The forecast stays where it is. | none | Work continues in the planned sequence. Feedback: If you are on programme this is the right call. If you are behind, holding the pace accepts the delay and whatever it costs. |  |
| CP-D13b | 〃 | Add a second finishing crew and work overtime — Costs ₹ 9 lakh. Should recover about two weeks. | Cost +₹ 9 lakh, Time −2 weeks, Quality −2 points | Two crews work extended hours. Two weeks are recovered. Supervisors report more minor defects from tired workers. Feedback: Adding resources to shorten the schedule is called crashing. It always costs money, and long hours tend to cost some quality too. |  |
| CP-D13c | 〃 | Start ceilings and floor finishes before the services are tested — No extra cost. Should recover about three weeks by overlapping activities. | Time −3 weeks | Ceilings are closed and floors laid while pressure testing of the pipework is still to come. Feedback: Overlapping activities that were planned in sequence is called fast-tracking. It costs nothing up front, but it adds the risk of rework if the earlier activity fails. |  |
| CP-D14a | [Budget] The floor finish is the most expensive item left. Do you look for a saving? — The specification names a particular vitrified tile. A similar-looking tile is available for less. | Keep the specified tile — No saving. | none | The specified tile is ordered. Feedback: Keeping to the specification is always acceptable. An approved alternative could have saved money without risk. |  |
| CP-D14b | 〃 | Propose an equivalent tile and wait for the client's approval — Saves about ₹ 5 lakh if approved. Samples and test certificates go to the client. | Cost −₹ 5 lakh | The client's architect checks the samples and certificates and approves the alternative in writing. Feedback: A saving that keeps the required performance and is approved by the client is value engineering. The approval is what makes it safe. |  |
| CP-D14c | 〃 | Switch to the cheaper tile without asking — Saves about ₹ 10 lakh. Most people would not notice the difference. | Cost −₹ 10 lakh | The cheaper tile is ordered and laid. Feedback: Changing a specified material without approval is not value engineering. It is a breach of the contract that someone will notice at handover. |  |

## Events and consequences: Finishes

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-E8a | Lift and air-conditioning plant | the learner chose "Order now" | The lift and the plant arrive in week 34 as booked and are installed in sequence with the finishes. | none |  |
| CP-E8b | 〃 | in every other case | You placed the order months later, and the manufacturer's delivery time has not changed. The lift and plant arrive four weeks after they were needed. Finished areas are reopened to get them in, and the site stays open longer. | Cost +₹ 8 lakh, Time +3 weeks |  |
| CP-E9a | Pressure test on the pipework (Only happens when: the learner chose "Start ceilings and floor finishes before the services are tested") | the learner chose "Hold a coordination workshop on a combined model before installation" | A joint leaks during the pressure test above a finished ceiling. Because the pipework was coordinated and easy to reach, the damage is limited to one room. | Cost +₹ 4 lakh, Time +1 week, Quality −2 points |  |
| CP-E9b | 〃 | in every other case | Two joints leak during the pressure test above finished ceilings. Ceilings come down and a floor finish is ruined. Much of the time you gained is lost again. | Cost +₹ 10 lakh, Time +2 weeks, Quality −5 points |  |

## Decisions: Testing and handover

The work is nearly complete. What remains is checking, fixing defects (snagging), and handing the building to the client.

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-D15a | [Quality] How do you prepare for the client's inspection? | Inspect every room with the trades first and fix what you find — Takes about one more week. | Time +1 week, Quality +6 points | Your team lists 340 minor defects room by room and the trades clear them before the client arrives. Feedback: Finding your own defects first takes time but turns the client's inspection into a formality. |  |
| CP-D15b | 〃 | Invite the client now and fix whatever they point out — No extra time planned. | none | The client's inspection is booked for this week. Feedback: Letting the client find the defects saves a week on paper and costs it back, with interest, in re-inspections and lost confidence. |  |
| CP-D16a | [Resources] When do you release the site team and subcontractors? | Keep a core team until the client signs off — Costs ₹ 3 lakh. | Cost +₹ 3 lakh | A supervisor and a small crew from each trade stay on site. Feedback: Keeping people who know the building until sign-off means defects are fixed in days. |  |
| CP-D16b | 〃 | Release everyone now to save cost — Saves ₹ 4 lakh. | Cost −₹ 4 lakh | The trades leave for their next jobs. Feedback: Releasing the team early saves money only if nothing is left to fix. |  |

## Events and consequences: Testing and handover

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| CP-E10a | The client's inspection | the learner chose "Inspect every room with the trades first and fix what you find" | The client's team finds a handful of minor items, all fixed the same day. | none |  |
| CP-E10b | 〃 | the learner chose "Release everyone now to save cost" | The client's team lists over 300 defects and refuses to take the building. The trades have already left, so getting them back takes weeks. | Cost +₹ 6 lakh, Time +3 weeks, Quality −4 points |  |
| CP-E10c | 〃 | in every other case | The client's team lists over 300 defects and refuses to take the building until they are fixed and re-inspected. | Cost +₹ 3 lakh, Time +2 weeks, Quality −4 points |  |
| CP-E11a | The floor tiles (Only happens when: the learner chose "Switch to the cheaper tile without asking") | always | The client's architect notices the tile is not the one specified and that nobody approved the change. The floors in the public areas are taken up and relaid with the specified tile, at your cost. | Cost +₹ 22 lakh, Time +2 weeks, Quality −3 points |  |
| CP-E12a | Payment for the computer lab change | the learner chose "Price it, get a signed variation, then start" | The signed variation is included in the final account and the client pays the ₹ 12 lakh. Because the variation also gave one extra week, that week does not count as delay. | Time −1 week |  |
| CP-E12b | 〃 | the learner chose "Start the work now and agree the cost later" | The client's finance team says there is no written instruction and no agreed price. After weeks of argument they pay half of the ₹ 12 lakh. Your commercial team's time on the dispute adds to the loss. | Cost −₹ 4 lakh |  |
| CP-E12c | 〃 | in every other case | There was no change to pay for. The client opens the building without the computer lab and is already asking another contractor to quote for it. | none |  |
| CP-E13a | The completion date | Forecast duration is at least 54 weeks | The building is handed over six or more weeks late. The client applies the delay damages in the contract for every week, and the site running costs for the extra weeks come out of your margin. | Cost +₹ 30 lakh |  |
| CP-E13b | 〃 | Forecast duration is more than 48 weeks | The building is handed over late. The client applies the delay damages in the contract for each week of delay. | Cost +₹ 12 lakh |  |
| CP-E13c | 〃 | in every other case | The building is handed over within the contract period. No delay damages apply. | none |  |

## Take-away messages in the report

These are the general lessons the report states. Check each is true and worded the way you would teach it.

| Ref | Shown when | Message | SME verdict |
| --- | --- | --- | --- |
| CP-T1 | the learner chose "Run a risk workshop and keep a risk register" | Risk planning gave you options: Because risks were listed with owners and back-up plans, you were ready for problems that catch other projects out. |  |
| CP-T2 | NOT (the learner chose "Run a risk workshop and keep a risk register") | No risk plan meant fewer options: Without a risk register, back-up options were never prepared. When a predictable problem arrived you could only react. |  |
| CP-T3 | (the learner chose "The lowest bidder, a supplier new to you") AND (the learner the event "News from the steel supplier" went this way: Your new supplier has taken on more orders than its mill can roll. The…) | The cheapest supplier was not the cheapest choice: The saving on steel was smaller than the cost of the delay it caused. For critical items, weigh reliability with price. |  |
| CP-T4 | the learner chose "Wait a few months for a better price" | Long-lead items need early orders: The lift needed 20 weeks whatever the price. Waiting for a small saving used up that time. |  |
| CP-T5 | (the learner chose "Remove the formwork earlier than planned") AND (NOT (the learner the event "Test results on the first slab" went this way: The independent lab reports that the first slab had not reached the re…)) | A schedule shortcut became a quality failure: Removing formwork early saved two weeks and then cost more than that in repairs. Time saved by cutting quality is borrowed, not saved. |  |
| CP-T6 | the learner the event "Test results on the first slab" went this way: The independent lab reports that the first slab had not reached the re… | Independent checks caught a problem early: Testing found the weak slab before any damage was done. The check cost far less than the repair would have. |  |
| CP-T7 | the learner chose "Hire a second set of formwork" | You bought time without risking quality: A second set of formwork shortened the frame by adding resources, not by cutting the curing time. |  |
| CP-T8 | the learner chose "Price it, get a signed variation, then start" | Change control protected the budget: A signed variation meant the client paid for their change and the finish date moved with it. |  |
| CP-T9 | the learner chose "Start the work now and agree the cost later" | Unwritten changes are unpaid changes: Starting changed work on a verbal instruction left you carrying cost you could not fully recover. |  |
| CP-T10 | the learner chose "Hold a coordination workshop on a combined model before installation" | Coordination before installation avoided rework: Clashes found on the model cost design time only. This is the main reason projects coordinate services before they build. |  |
| CP-T11 | the learner chose "Let the trades sort it out on site" | Clashes found on site are the expensive kind: Leaving the trades to sort it out led to work being taken down and redone. |  |
| CP-T12 | the learner chose "Switch to the cheaper tile without asking" | A saving without approval is a liability: Substituting a material without the client's approval led to the work being rejected and redone. |  |
| CP-T13 | the learner chose "Start ceilings and floor finishes before the services are tested" | Fast-tracking trades cost for risk: Overlapping finishes with testing saved time on paper and exposed finished work to damage when the test failed. |  |
| CP-T14 | the learner chose "Inspect every room with the trades first and fix what you find" | You found your own defects first: A week of internal inspection made the client's inspection short and protected the quality score. |  |

## Glossary

Plain-language meanings shown when the learner hovers over a term.

| Ref | Term | Meaning shown | SME verdict |
| --- | --- | --- | --- |
| CP-G1 | float | Spare time an activity has before it delays the finish date. |  |
| CP-G2 | critical path | The chain of activities that sets the finish date. A delay to any of them delays the whole project. |  |
| CP-G3 | risk register | A list of what could go wrong, how likely and how serious it is, who owns it and what the back-up plan is. |  |
| CP-G4 | long-lead items | Things that take many weeks to make and deliver, so they must be ordered early. |  |
| CP-G5 | formwork | The temporary mould that holds wet concrete in shape until it is strong enough to support itself. |  |
| CP-G6 | variation order | A written, priced and signed instruction that changes the contract work. |  |
| CP-G7 | variation | A change to the contract work. It should be agreed in writing with its cost and time before work starts. |  |
| CP-G8 | value engineering | Finding a cheaper way to get the same required performance, with the client's approval. |  |
| CP-G9 | crashing | Shortening the schedule by adding people, equipment or hours. It costs money. |  |
| CP-G10 | fast-tracking | Shortening the schedule by overlapping activities that were planned one after the other. It adds risk of rework. |  |
| CP-G11 | snagging | Checking finished work for defects and fixing them before handover. |  |
| CP-G12 | delay damages | Money the contract lets the client deduct for each week the building is handed over late. |  |
| CP-G13 | dewatering | Pumping water out of an excavation to keep it dry. |  |

## Reflection question

| Ref | Question shown at the end | SME verdict |
| --- | --- | --- |
| CP-R1 | Which one decision would you change first if you ran this project again, and what would it have cost you at the time you made it? |  |

---

# BIM coordination: clash review

Version 0.1 · Status: **needs SME review** · 108 lines to review

> The building, every clash, every figure and every 'who should move' rule below were written as illustrative placeholders by a non-expert. None is an industry standard. A subject expert must check all of them. The terms hard clash, soft clash and federated model, and the rule that large, less flexible services are placed first, follow the wording of the course quizzes for M13_L01 and M05_L04. The geometry is original and simplified: pipes are drawn level, and sizes are rounded.

## Setting and assumptions

The made-up project the learner works on. Check that it is believable and suitable for the programme.

| Ref | Item | What the simulation says | SME verdict |
| --- | --- | --- | --- |
| BC-A1 | Purpose | Learners inspect a simple building model, find places where structure and services clash, choose how to resolve each one, and see what their choices cost during construction. |  |
| BC-A2 | Programme it supports | BIM Professional Program for MEP Engineers (programme confirmed by Vignesh on 2026-12-24). PROPOSED placement, read from the C57 course master sheets: Studio S07, Module M13 'Coordination & Clash Detection', building on session M05_L04 'MEP Coordination & Corridor Sections'. Vignesh to confirm the placement. |  |
| BC-A3 | Course link: M13_L01 | Clashes and the importance of clash detection. Where it appears: The whole simulation: design-stage cost against site cost for each clash |  |
| BC-A4 | Course link: M13_L01 | Hard clash and soft clash. Where it appears: Each clash is labelled; C7 is the soft clash |  |
| BC-A5 | Course link: M13_L03 | Reviewing and resolving clashes. Where it appears: The three ways to resolve each clash |  |
| BC-A6 | Course link: M05_L04 | Priority order of coordination. Where it appears: C1, C2, C4, C5: large, less flexible services stay; smaller ones move |  |
| BC-A7 | Course link: M05_L04 | General considerations for services zoning. Where it appears: C7 (access for maintenance) and the ceiling-height consequences |  |
| BC-A8 | Lead text | The structural and services models for a small two-storey building have been combined into one federated model for the first time. Find where they clash and decide what to do about each one before it is built. |  |
| BC-A9 | Learner role | You are the BIM coordinator. Each design team has modelled its own part: the concrete structure, the air ducts, the pipes, the sprinklers and the cable trays. Your job is to find where they run into each other and agree a fix while it is still only a drawing. |  |
| BC-A10 | Fact: Building | 2 floors (A made-up concrete-framed block, 18 m by 12 m) |  |
| BC-A11 | Fact: Models combined | 5 (Structure, HVAC, plumbing, fire, electrical) |  |
| BC-A12 | Fact: Your time | 10 to 15 min (Find, decide, then see it built) |  |

## The building model

Original, simplified geometry made for this simulation. Sizes are in metres. Check they are believable; they do not need to match any real project.

| Ref | Item | Value | SME verdict |
| --- | --- | --- | --- |
| BC-S1 | Column grid along the building | 0, 6, 12, 18 |  |
| BC-S2 | Column grid across the building | 0, 6, 12 |  |
| BC-S3 | Floor levels (top of slab) | Ground floor 0, First floor 3.6, Roof 7.2 |  |
| BC-S4 | Slab thickness | 0.2 |  |
| BC-S5 | Column size (square) | 0.45 |  |
| BC-S6 | Beam width × depth (depth includes the slab) | 0.3 × 0.6 |  |
| BC-S7 | Main supply duct, ground floor (first run) | 8000 × 400 × 800 mm, underside at 2.55 |  |
| BC-S8 | Main supply duct, ground floor (second run) | 8000 × 400 × 800 mm, underside at 2.7 |  |
| BC-S9 | Chilled water pipe, ground floor | pipe, 150 mm diameter, centre height 2.8 |  |
| BC-S10 | Drainage pipe (flows by gravity), ground floor | pipe, 110 mm diameter, centre height 2.85 |  |
| BC-S11 | Cable tray, ground floor | 450 × 100 × 5000 mm, underside at 2.8 |  |
| BC-S12 | Sprinkler main, ground floor | pipe, 100 mm diameter, centre height 2.6 |  |
| BC-S13 | Sprinkler branch, ground floor | pipe, 100 mm diameter, centre height 2.6 |  |
| BC-S14 | Water riser (vertical pipe) | pipe, 150 mm diameter, centre height vertical |  |
| BC-S15 | Main supply duct, first floor | 16000 × 400 × 800 mm, underside at 6.15 |  |
| BC-S16 | Cable tray, first floor | 13000 × 100 × 450 mm, underside at 6.25 |  |
| BC-S17 | Rainwater pipe (flows by gravity), first floor | pipe, 110 mm diameter, centre height 6.8 |  |
| BC-S18 | Fan coil unit, first floor | 1200 × 500 × 800 mm, underside at 6 |  |
| BC-S19 | Space needed to service the fan coil unit | 1200 × 500 × 800 mm, underside at 6 |  |
| BC-S20 | Sprinkler main, first floor | pipe, 100 mm diameter, centre height 6.3 |  |
| BC-S21 | Hints the learner may use | 3 |  |

## Measures and scoring

How the learner is scored. A value at "full marks" or better scores 100 for that measure; at "zero marks" or worse it scores 0; in between is a straight line. The overall score is the weighted average.

| Ref | Measure | Starts at | Plan | Full marks at | Zero marks at | Weight | SME verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BC-M1 | Clashes dealt with | 0 of 8 | none | 8 of 8 | 2 of 8 | 1 |  |
| BC-M2 | Extra cost | ₹ 0.0 lakh | none | ₹ 2.0 lakh | ₹ 28.0 lakh | 1 |  |
| BC-M3 | Delay | 0 days | none | 2 days | 28 days | 1 |  |
| BC-M4 | Design quality | 80 / 100 | none | 82 / 100 | 55 / 100 | 1 |  |

## Score bands

The headline the learner sees for their overall score.

| Ref | Overall score from | Headline | Text | SME verdict |
| --- | --- | --- | --- | --- |
| BC-B1 | 85 | A well-coordinated model | You found the clashes and fixed them on the drawings, where a fix costs a little design time. Very little was left to go wrong on site. |  |
| BC-B2 | 60 | Mostly coordinated | Most clashes were dealt with in the model. The ones that were missed, or resolved the hard way, are where the cost and delay came from. |  |
| BC-B3 | 35 | Too much left for site | Several clashes reached the site. Each one cost many times what the drawing change would have. |  |
| BC-B4 | 0 | Coordination on site, not in the model | Most clashes were found by the installers. That is the most expensive place to find them. Look at the difference between design-stage and site costs below, then try again. |  |

## Decisions: Coordination review

| Ref | Decision | Option | Immediate effect | What the learner is told | SME verdict |
| --- | --- | --- | --- | --- | --- |
| BC-D1a | [Duct and beam, Hard clash] The main duct runs into a beam — On the ground floor, the second run of the main supply duct was drawn 150 mm higher than the first. Its top passes through the bottom of a concrete beam. | Lower this duct run by 150 mm so it passes under the beam — A drawing change by the HVAC designer. | Cost +₹ 0.2 lakh | The HVAC designer lowers the run to match the first one. It now clears the beam. Feedback: The service moved, not the structure. Fixing it on the drawing cost a little design time and nothing else. |  |
| BC-D1b | 〃 | Ask the structural engineer for an opening through the beam — The duct stays where it is. | Cost +₹ 2.0 lakh, Delay +6 days, Quality −4 points | The structural engineer refuses: an opening this wide would cut through most of the beam. A week is lost before the duct is lowered after all. Feedback: Structure is the hardest thing to change. Asking it to move for a large duct wasted a week before the obvious fix was made. |  |
| BC-D1c | 〃 | Leave it for the installer to sort out on site — No design cost now. | none | The clash is noted and left in the model. Feedback: The clash was known and cheap to fix on the drawing. Leaving it meant paying site prices for the same fix. |  |
| BC-D2a | [Pipe and duct, Hard clash] A chilled water pipe passes through the main duct — On the ground floor, a 150 mm chilled water pipe crosses the main supply duct at the same height. | Take the pipe up and over the duct — Four extra bends in the pipe. | Cost +₹ 0.3 lakh | The pipe rises over the duct between the beams and drops back down. Feedback: The smaller, more flexible service moved around the larger one. Large ducts have fixed routes and are placed first, and smaller services cross over them. A few bends in a small pipe are cheap. |  |
| BC-D2b | 〃 | Lower the whole duct run to pass under the pipe — The duct drops by 350 mm along its length. | Cost +₹ 1.2 lakh | The duct run is lowered along its whole length to clear one pipe. Feedback: This works, but it moved the largest item in the ceiling to make way for one of the smallest, and used up ceiling height along the whole run. |  |
| BC-D2c | 〃 | Leave it for the installers to sort out on site — No design cost now. | none | The clash is noted and left in the model. Feedback: Whoever installs first takes the space. The second trade then pays to work around it. |  |
| BC-D3a | [Drain and cable tray, Hard clash] A drainage pipe crosses a cable tray at the same height — On the ground floor, a drainage pipe and a cable tray cross at the same height. The drainage pipe relies on a steady downward slope to flow. | Raise the cable tray to pass over the drain — A drawing change by the electrical designer. | Cost +₹ 0.2 lakh | The tray is raised 200 mm and passes over the drain. Feedback: A pipe that flows by gravity cannot go up and down. Cables can, so the tray moved. |  |
| BC-D3b | 〃 | Dip the drainage pipe under the tray — Two extra bends in the drain. | Cost +₹ 0.3 lakh | The drain is drawn with a dip under the tray. Feedback: The clash disappeared from the model, but a dip in a gravity drain holds water and solids. The model was clash-free and the design was wrong. |  |
| BC-D3c | 〃 | Leave it for the installers to sort out on site — No design cost now. | none | The clash is noted and left in the model. Feedback: On site the trade that arrives first wins. Here that was the wrong one. |  |
| BC-D4a | [Pipe and column, Hard clash] A sprinkler pipe runs straight into a column — On the ground floor, a sprinkler branch pipe was drawn along a grid line and ends inside a concrete column. | Shift the pipe 500 mm to one side of the column — A drawing change by the fire designer. | Cost +₹ 0.1 lakh | The branch is redrawn half a metre off the grid line and clears the column. Feedback: A pipe drawn through a column is a drafting slip. A small sideways move fixes it for almost nothing. |  |
| BC-D4b | 〃 | Ask the structural engineer to move the column — The pipe stays where it is. | Cost +₹ 1.5 lakh, Delay +5 days, Quality −3 points | The structural engineer declines to move a column for a 100 mm pipe. Five days are lost before the pipe is shifted after all. Feedback: Columns carry the building. They do not move for a small pipe. The request cost time and goodwill. |  |
| BC-D4c | 〃 | Leave it: the installer will go around the column — No design cost now. | none | The clash is noted and left in the model. Feedback: The installer will go around it, but with pipework already made to the wrong drawing. |  |
| BC-D5a | [Duct and cable tray, Hard clash] A cable tray overlaps the main duct along its whole length — On the first floor, the cable tray and the main duct run side by side, but the tray was drawn 125 mm inside the duct for 13 metres. | Shift the tray 300 mm sideways into clear space — A drawing change by the electrical designer. | Cost +₹ 0.2 lakh | The tray moves sideways and now runs beside the duct with a gap. Feedback: There was free space next to the duct. The simplest fix kept both services at the same height and easy to reach. |  |
| BC-D5b | 〃 | Put the tray underneath the duct — Uses 250 mm more ceiling depth. | Cost +₹ 0.6 lakh | The tray is moved to run directly under the duct. Feedback: Stacking removed the clash but used ceiling height that was not needed. |  |
| BC-D5c | 〃 | Leave it for the installers to sort out on site — No design cost now. | none | The clash is noted and left in the model. Feedback: A clash that runs for 13 metres is the most expensive kind to find on site. |  |
| BC-D6a | [Pipe and floor slab, Hard clash] The water riser passes through the first floor slab — The vertical water riser goes up through the first floor slab. The model shows solid concrete at this point. A riser has to pass through the floor somewhere. | Check the structural drawings and confirm the opening with the structural engineer — A short query. | Cost +₹ 0.1 lakh, Quality +2 points | The engineer finds that the sleeve on the structural drawing is 400 mm from where the riser is modelled. The sleeve is moved on the drawing before the slab is cast, and added to the model. Feedback: Not every clash needs a redesign. Some need a question. Asking it found a real mismatch between two drawings. |  |
| BC-D6b | 〃 | Close it as a false alarm: risers always go through slabs — No action. | none | The clash is closed without checking. Feedback: The clash looked like a false alarm and was closed on an assumption. A clash can only be closed on evidence. |  |
| BC-D6c | 〃 | Move the riser to the outside of the building — Avoids the slab altogether. | Cost +₹ 2.5 lakh, Delay +2 days, Quality −4 points | The riser is redrawn on the outside wall, with new connections back into each floor. Feedback: This avoided the question and did not answer it. It added pipework and wall penetrations to solve something a short query would have settled. |  |
| BC-D7a | [Access space, Soft clash] A sprinkler pipe runs through the space needed to service a unit — On the first floor, a sprinkler main passes through the clear space in front of a fan coil unit. Nothing solid touches, but that space is needed to pull out the filter and motor. | Move the sprinkler main 700 mm clear of the access space — A drawing change by the fire designer. | Cost +₹ 0.2 lakh | The sprinkler main is redrawn clear of the access space. Feedback: This was a soft clash. A clash does not have to be two solid things touching. Space for people to maintain equipment is part of the design. |  |
| BC-D7b | 〃 | Approve it: nothing actually touches — No action. | none | The clash is closed as acceptable. Feedback: Nothing touched, so it was approved. A soft clash is still a clash. The building could be built but the unit could not be maintained. |  |
| BC-D7c | 〃 | Move the fan coil unit and its access space 600 mm away from the pipe — The duct connections to the unit change. | Cost +₹ 0.8 lakh | The unit and its access space are moved clear of the pipe. Feedback: This works. Moving the unit and its connections costs more than moving one straight pipe. |  |
| BC-D8a | [Drain and beam, Hard clash] A rainwater pipe passes through a beam — On the first floor, a rainwater pipe from the roof runs just under the roof slab and passes through the middle of a beam. It flows by gravity, so it cannot rise, and it has little height to lose. | Ask the structural engineer for a sleeve through the beam — Takes a couple of days to check and draw. | Cost +₹ 0.4 lakh, Delay +2 days | The engineer checks the beam and approves a 150 mm sleeve at mid-depth, away from the supports. It is added to the structural drawings before the beam is cast. Feedback: Structure usually stays put, but a small planned sleeve, checked by the engineer before casting, can be the best route for a gravity pipe. |  |
| BC-D8b | 〃 | Drop the pipe below the beam and below the main duct — The pipe drops by 750 mm. | Cost +₹ 0.9 lakh | The pipe is lowered to pass under both the beam and the duct. Feedback: This avoids the structure, but the pipe had to drop below the duct as well, which used a lot of ceiling height. |  |
| BC-D8c | 〃 | Leave it: the site team can drill through the beam — No design cost now. | none | The clash is noted and left in the model. Feedback: A hole planned before casting is a sleeve. A hole drilled afterwards without a check is damage. |  |

## Events and consequences: Construction

For each event the first line whose condition is true is the one the learner gets.

| Ref | Event | Happens when | What the learner is told | Effect | SME verdict |
| --- | --- | --- | --- | --- | --- |
| BC-E1a | Main duct at the beam, ground floor | the learner chose "Not found during the review" | Nobody spotted that the duct passes through a beam. The duct section arrives on site and does not fit. A flatter section is made to order, and the corridor ceiling is lowered around it. | Cost +₹ 4.5 lakh, Delay +4 days, Quality −3 points |  |
| BC-E1b | 〃 | the learner chose "Leave it for the installer to sort out on site" | The duct section arrives on site and does not fit under the beam. A flatter section is made to order, and the corridor ceiling is lowered around it. | Cost +₹ 4.5 lakh, Delay +4 days, Quality −3 points |  |
| BC-E2a | Chilled water pipe at the main duct, ground floor | the learner chose "Not found during the review" | Nobody spotted the pipe crossing the duct. The duct is installed first, the pipe fitters find their route blocked, and the pipework is cut and re-made on site. | Cost +₹ 3.0 lakh, Delay +3 days |  |
| BC-E2b | 〃 | the learner chose "Lower the whole duct run to pass under the pipe" | With the duct 350 mm lower, the ground floor corridor ceiling is lower than the architect designed. | Quality −3 points |  |
| BC-E2c | 〃 | the learner chose "Leave it for the installers to sort out on site" | The duct is installed first. The pipe fitters arrive to find their route blocked, and cut and re-make the pipework with extra bends and new insulation. | Cost +₹ 3.0 lakh, Delay +3 days |  |
| BC-E3a | Drainage pipe at the cable tray, ground floor | the learner chose "Not found during the review" | Nobody spotted the drain and tray crossing. The electricians install the tray first, the plumber cannot keep the slope of the drain, and the tray is taken down and re-fixed higher. | Cost +₹ 2.8 lakh, Delay +3 days |  |
| BC-E3b | 〃 | the learner chose "Dip the drainage pipe under the tray" | The dip in the drain collects solids and blocks within months of opening. The ceiling is opened and the pipe re-laid to a steady slope. | Cost +₹ 2.5 lakh, Quality −8 points |  |
| BC-E3c | 〃 | the learner chose "Leave it for the installers to sort out on site" | The electricians install the tray first. The plumber cannot keep the slope of the drain and the tray has to be taken down and re-fixed higher. | Cost +₹ 2.8 lakh, Delay +3 days |  |
| BC-E4a | Sprinkler branch at the column, ground floor | the learner chose "Not found during the review" | Nobody spotted the sprinkler pipe drawn through a column. The pre-made pipework does not fit, new sections are made, and the sprinkler head positions are re-checked. | Cost +₹ 1.2 lakh, Delay +2 days |  |
| BC-E4b | 〃 | the learner chose "Leave it: the installer will go around the column" | The pre-made sprinkler pipework does not fit past the column. New sections are made and the sprinkler head positions are re-checked. | Cost +₹ 1.2 lakh, Delay +2 days |  |
| BC-E5a | Cable tray beside the main duct, first floor | the learner chose "Not found during the review" | Nobody spotted the tray overlapping the duct. The duct goes in first, and thirteen metres of tray and its supports have to be re-set out and re-fixed. | Cost +₹ 5.0 lakh, Delay +5 days |  |
| BC-E5b | 〃 | the learner chose "Put the tray underneath the duct" | With the tray hung under the duct, the first floor corridor ceiling is lower than the architect designed. | Quality −3 points |  |
| BC-E5c | 〃 | the learner chose "Leave it for the installers to sort out on site" | The duct goes in first. The electricians find the tray brackets land inside the duct for the whole run. Thirteen metres of tray and its supports are re-set out and re-fixed. | Cost +₹ 5.0 lakh, Delay +5 days |  |
| BC-E6a | Water riser at the first floor slab | the learner chose "Not found during the review" | Nobody checked where the riser passes through the slab. The sleeve cast into the slab is 400 mm away from the riser. The slab is scanned for reinforcement and a new hole is cored. | Cost +₹ 2.2 lakh, Delay +3 days, Quality −3 points |  |
| BC-E6b | 〃 | the learner chose "Close it as a false alarm: risers always go through slabs" | The sleeve cast into the slab is 400 mm away from the riser position. The slab is scanned for reinforcement and a new hole is cored through it. | Cost +₹ 2.2 lakh, Delay +3 days, Quality −3 points |  |
| BC-E7a | Access to the fan coil unit, first floor | the learner chose "Not found during the review" | Nobody spotted the pipe in front of the fan coil unit. At commissioning the filter cannot be removed. The sprinkler main is drained, cut and re-routed above a finished ceiling. | Cost +₹ 3.5 lakh, Delay +3 days, Quality −5 points |  |
| BC-E7b | 〃 | the learner chose "Approve it: nothing actually touches" | At commissioning the maintenance team cannot remove the filter from the fan coil unit. The sprinkler main is drained, cut and re-routed above a finished ceiling. | Cost +₹ 3.5 lakh, Delay +3 days, Quality −5 points |  |
| BC-E8a | Rainwater pipe at the roof beam | the learner chose "Not found during the review" | Nobody spotted the rainwater pipe passing through the beam. The plumber drills through the cast beam and cuts reinforcing bars. Work stops while the structural engineer designs a repair. | Cost +₹ 6.5 lakh, Delay +6 days, Quality −8 points |  |
| BC-E8b | 〃 | the learner chose "Drop the pipe below the beam and below the main duct" | With the rainwater pipe 750 mm lower, the first floor ceiling near the east end is lower than the architect designed. | Quality −3 points |  |
| BC-E8c | 〃 | the learner chose "Leave it: the site team can drill through the beam" | The plumber drills through the cast beam and cuts reinforcing bars. Work stops in the area while the structural engineer designs a repair. | Cost +₹ 6.5 lakh, Delay +6 days, Quality −8 points |  |
| BC-E9a | Ceiling heights across the building (Only happens when: ((the learner chose "Lower the whole duct run to pass under the pipe") AND (the learner chose "Put the tray underneath the duct")) OR ((the learner chose "Lower the whole duct run to pass under the pipe") AND (the learner chose "Drop the pipe below the beam and below the main duct")) OR ((the learner chose "Put the tray underneath the duct") AND (the learner chose "Drop the pipe below the beam and below the main duct"))) | always | Each lowered service looked acceptable alone. Together they push the ceilings below the agreed minimum in more than one area. The architect rejects the ceiling layout and it is redesigned with boxed-in sections. | Cost +₹ 1.5 lakh, Delay +3 days, Quality −4 points |  |

## Take-away messages in the report

These are the general lessons the report states. Check each is true and worded the way you would teach it.

| Ref | Shown when | Message | SME verdict |
| --- | --- | --- | --- |
| BC-T1 | Clashes dealt with is at least 8 of 8 | You found every clash: Nothing was left for the installers to discover. |  |
| BC-T2 | Clashes dealt with is less than 8 of 8 | Missed clashes were the costliest: A clash nobody decides on becomes a site problem at site prices. Turn each discipline on and off, and look at one floor at a time, to make them easier to see. |  |
| BC-T3 | (the learner chose "Leave it for the installer to sort out on site") OR (the learner chose "Leave it for the installers to sort out on site") OR (the learner chose "Leave it for the installers to sort out on site") OR (the learner chose "Leave it: the installer will go around the column") OR (the learner chose "Leave it for the installers to sort out on site") OR (the learner chose "Leave it: the site team can drill through the beam") | "Sort it out on site" cost many times more: Compare the cost of a drawing change with the cost of the same fix on site. That gap is the reason coordination is done in the model. |  |
| BC-T4 | (the learner chose "Ask the structural engineer for an opening through the beam") OR (the learner chose "Ask the structural engineer to move the column") | Structure moves last: Beams and columns are the hardest things to change. Services usually move around them, smaller and more flexible ones first. |  |
| BC-T5 | the learner chose "Dip the drainage pipe under the tray" | A clash-free model is not always a correct design: Dipping the drain removed the clash and broke the drain. Pipes that flow by gravity keep their slope, and other services move around them. |  |
| BC-T6 | the learner chose "Raise the cable tray to pass over the drain" | Gravity pipes kept their slope: You moved the cable tray, which can go up and over, and left the drain on its steady fall. |  |
| BC-T7 | the learner chose "Check the structural drawings and confirm the opening with the structural engineer" | You asked before closing a clash: Some clashes need a question, not a redesign. Asking found a real mismatch between the model and the structural drawings. |  |
| BC-T8 | the learner chose "Approve it: nothing actually touches" | Soft clashes are real clashes: Nothing touched, but the unit could not be maintained. Space for access is part of the design. |  |
| BC-T9 | the learner chose "Ask the structural engineer for a sleeve through the beam" | A planned opening, checked by the engineer: Structure can sometimes make way for a service, when the engineer checks it and it is built in before casting. |  |

## Glossary

Plain-language meanings shown when the learner hovers over a term.

| Ref | Term | Meaning shown | SME verdict |
| --- | --- | --- | --- |
| BC-G1 | HVAC | Heating, ventilation and air conditioning. |  |
| BC-G2 | hard clash | Two physical objects occupy the same space in the model, such as a pipe passing through a beam. |  |
| BC-G3 | soft clash | Two objects do not touch, but one sits inside the clear space another needs for safety, access or maintenance. |  |
| BC-G4 | federated model | The separate models from each discipline, linked into one combined view. Each model stays its own file. |  |
| BC-G5 | chilled water pipe | A pipe that carries cold water to cooling units around the building. |  |
| BC-G6 | cable tray | An open metal tray that carries electrical cables. |  |
| BC-G7 | riser | A pipe or duct that runs vertically between floors. |  |
| BC-G8 | sleeve | A short tube cast into concrete to leave a planned hole for a pipe. |  |
| BC-G9 | fan coil unit | A small unit above the ceiling that blows air over a cold or hot coil to cool or heat a room. |  |
| BC-G10 | gravity | Flow that relies on a steady downward slope, with no pump. |  |
| BC-G11 | sprinkler main | The larger sprinkler pipe that feeds the smaller branch pipes. |  |
| BC-G12 | commissioning | Testing and setting up the building's systems before handover. |  |

## Reflection question

| Ref | Question shown at the end | SME verdict |
| --- | --- | --- |
| BC-R1 | On a real project you would not be told how many clashes there are. How would you decide that a model is coordinated enough to build from? |  |

---

220 lines in total.
