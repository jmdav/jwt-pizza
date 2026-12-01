# Curiosity Report: Komodo

## Why this topic?

Docker containers are a fantastic way to host a variety of different services on the same server. We went over this in class, and I have quite a few running across a few servers for various personal projects. 
When I was working on the logging and visualization milestones, I broke one of my authentication secrets. I was able to catch it quickly—a few minutes later all the graphs went dark and I was able to quickly diagnose what went wrong. 
This was in stark contrast to my club penguin server going down for weeks before someone finally told me it was broken. I had no visibility on my personal projects. Not that uptime is particularly vital for a buggy club penguin server that maybe one person uses every six months, but I wanted some kind of solution for monitoring the health of all the different docker containers I was running across servers.

Enter Komodo!

## Why Komodo?

There’s a million different solutions for monitoring server health. It’s a common problem. The trick was finding something that was simple, maintainable, and that provided individual control for each docker container.

Grafana would have been a great choice for keeping detailed data and sending alerts when things went down. The issue is hooking everything up, which has to be done with a whole different set of programs, then configuring the whole dashboard–which is an incredibly powerful level of control, but completely overkill for what I’m going for. And, more importantly, Grafana is a tool for visualizing data, not centralizing server maintenance, so I’d still need to couple it with something else.

Plus, we already went over everything in class so it would make a lame report.

One of my nerd friends recommended Portainer, which looked like a great, simple way of both setting up docker containers from a dashboard and monitoring their health in a centralized way. If there's an industry standard "state of the art," it's probably Portainer.

But then I found a service called Komodo - an open-source alternative that's a little more complicated but has some really awesome automated deployment features. It's starting to gain a lot of popularity over Portainer in the hobbyist space, and it's what I chose to go with for this project.

The basic features that got me excited about it:

- Centralized docker container dashboard, with system metrics and statuses

- Aggregated metrics and controls across multiple servers (I run a VPS and an old laptop in my living room, and I can treat them like one massive system in Komodo)

- Viewing logs and connecting to terminal sessions in individual containers from a GUI

- Deployment pipelines much like Github Actions

- Automatic alerts

## The Experiment

Make sure you expand your Oracle Cloud VPS block storage to the maximum capacity, because you hadn't done that yet for some reason. That's step 1.

Step 2 is to pull in the Komodo Compose files.

`sudo mkdir -p /opt/komodo && cd /opt/komodo sudo wget https://raw.githubusercontent.com/moghtech/komodo/main/compose/ferretdb.compose.yaml sudo wget https://raw.githubusercontent.com/moghtech/komodo/main/compose/compose.env`

You have the choice of FerretDB or MongoDB. I chose FerretDB, because my Club Penguin server already uses Postgres.

Configure the compose.env with all the secrets and passwords you'd like.

Then when you spin up the container, it detects all your running docker containers automatically. And Komodo is set up and good to go! Now you can spend many happy hours fiddling with settings, digging around menus, and messing with your existing containers.

More advanced experiments

If you also happen to have some docker containers running on a laptop in your living room, you can set that up with Komodo Periphery.

Fortunately that's also easy! There's a python script which walks you through the setup:

`curl -sSL https://raw.githubusercontent.com/moghtech/komodo/main/scripts/setup-periphery.py`

Then you need to plug in an onboarding key from your master Komodo instance.

I already had Tailscale running between the two devices, so I didn't need to sweat port forwarding. I highly recommend that service.

You can also add an alerter in the alert dialog. Pushover is the most reliable service I found for iOS push notifications, and that setup was a breeze - basically just making an account and plugging in an API key.

And just like that, I have push notifications whenever any of my docker containers across any of my servers has an issue!

This saved me literally immediately, as the laptop's power saving settings were breaking its tailscale connection and I needed to debug it.

Finally, I wanted to set up an automated build pipeline, much like the one we set up in this class using AWS and github actions - but running entirely within Komodo.

I added a dockerfile in a web app repository which turns the application into a simple docker container which routes internet traffic through Caddy.

`# Stage 1: Build the Svelte + Vite bundle
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build`

`# Stage 2: Serve static files via lightweight Caddy
FROM caddy:2-alpine
COPY --from=builder /app/dist /srv
COPY Caddyfile /etc/caddy/Caddyfile
EXPOSE 80`

Then I connected Github to Komodo with an account token in the settings.

I needed to hook up a public domain to that machine so I could use webhooks, so I set up a developer domain to receive webhook messages and routed it to this server.

With that done, I made a Build in Komodo which serves the same purpose as Github Actions for jwt-pizza. Whenever it receives a webhook message from Github, it builds and deploys the docker container on that machine.

Now, for the traffic routing, you can set up a Komodo Stack that runs Caddy on the - wait, you just broke your stupid Club Penguin server because it was using a bunch of ports on nginx and you want to use those same ports on Caddy. Now you need to rewrite like 8 different config files because you spent two weeks last December doing the most mind-boggling Flash debugging to get the stupid server running and you're not dropping it now.

And if you follow all of those simple steps, and have exactly the same situation as me, you too, can manage all of your docker containers in one place, get alerts when things go down, and have a build pipeline set up for a simple web app!

## The Takeaways

Komodo rocks! I highly recommend it.

I also recommend remembering whether or not you wanted to use Caddy or Nginx on a machine BEFORE you're most of the way through setting your application up.

I'm going to be using this to automate deployments and monitor uptime for all my self-hosted projects. DevOps for the win! This class has now officially, significantly, changed my life for the better.
