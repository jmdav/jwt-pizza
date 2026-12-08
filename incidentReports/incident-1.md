# Incident: 2026-12-03 13-27-00

## Summary

Between 13:27 and 14:48 on 2026-12-03, Chaos Monkey shut down the JWT pizza vendor, completely blocking all pizza sales on the site. An estimated 100 pizza sales were attempted and failed during this period. This event failed to trigger any alerts, as the alerts on the order system were monitoring for high or low volume of orders, not the ratio of success to failure. Fortunately, the site's dashboard was checked about an hour after the incident and the failure was quickly resolved by clicking a link given in the Pizza Factory's HTTP response.

## Detection

This incident was only detected when the on-call DevOps engineer checked the dashboard around 14:45. No alerts were triggered, as all alerts were set around unusual amounts of traffic to the site or the failure of an internal service, (naively) assuming the stability of external services.

New alerts have been set for unusually low ratios of success to failure of the JWT pizza factory, as well as unusually high latency.

## Impact

0 support cases were raised. 1 VPS simulating traffic was affected, which was 100% of our users. No users sent any angry emails. An estimated 0.5₿ in potential revenue was lost during this period, or $26,751.

## Timeline

> [!NOTE]
> Detail the incident timeline. We recommend using UTC to standardize for timezones.
> Include any notable lead-up events, any starts of activity, the first known impact, and escalations. Note any decisions or changed made, and when the incident ended, along with any post-impact events of note.

All times are UTC.

- _13:27_ - Logs show sudden drop to 0% success rate with pizza orders.
- _14:45_ - DevOps engineer, concerned that he has not recieved any alerts thus far, checks dashboard.
- _14:45_ - DevOps engineer notices failure and begins investigating error logs and JWT pizza factory site.
- _14:48_ - Link clicked, service restored
- _14:50_ - Pizza orders verified to be stable and the issue resolved.

## Response

James Davies, the on-call DevOps engineer, was regularly checking the dashboard throughout the day as well as monitoring for alerts. Of course, no alert was sent. He noticed the error at 14:45 UTC and resolved it at 14:48 UTC, immediately setting up better alerting for future failures.

## Root cause

The root cause was determined to be automated chaos testing, resolved after clicking a link to report the issue. A lack of proper external service monitoring allowed the issue to last much longer than necessary.

## Resolution

Service was restored by clicking a link sent in the HTTP response from the pizza factory. Alerts were then configured to notify the on-call DevOps engineer when the pizza order error rate is greater than 99%.

## Prevention

This root cause has never been seen before.
By not clicking the "Initiate Chaos" button on the JWT Pizza Factory website, we can be reasonably certain it will not happen again.
But if it did... we would be ready.

## Action items

1. Alerts for low success rate in pizza orders
2. If incident happens again, automate chaos resolution by automatically clicking link
