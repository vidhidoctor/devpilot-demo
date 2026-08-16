import dotenv from "dotenv";
import { GithubProvider } from "./providers/github.provider.js";

dotenv.config();

const github = new GithubProvider();

const pr = await github.getPullRequest({
    owner: "vidhidoctor",
    repo: "devpilot-demo",
    prNumber: 1
});

console.log(pr);