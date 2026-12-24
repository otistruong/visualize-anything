I wrote `ddd-aggregate.json` and built `ddd-aggregate.html`. Open the HTML file in a browser; Space plays, arrow keys step.

It follows a purchase order with an approved limit through 15 steps. The first line fits, is saved, and a budget follows through a domain event. The second line would break the limit and the root refuses it.

Simplifications:
- How the event is delivered is not drawn.
- The budget always accepts the reservation.

Sources:
- Eric Evans, Domain-Driven Design Reference: https://www.domainlanguage.com/wp-content/uploads/2016/05/DDD_Reference_2015-03.pdf
- Vaughn Vernon, Effective Aggregate Design: https://www.dddcommunity.org/wp-content/uploads/files/pdf_articles/Vernon_2011_1.pdf

This is a teaching model. Check it against the sources before relying on it.
