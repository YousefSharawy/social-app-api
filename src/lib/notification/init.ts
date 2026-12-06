import { FirebaseProvider } from "../../pkg/notification/firebase";
import { MailjetProvider } from "../../pkg/notification/mailjet";
import  {env}  from "../config/env";
import fs from 'node:fs';

export const mailjetProvider = new MailjetProvider({
    apiKey: env.mailjet.apiKey,
    apiSecret: env.mailjet.apiSecret,
    fromEmail: env.mailjet.fromEmail,
    fromName: env.mailjet.fromName,
});

// TODO(firebase): disabled until the service-account JSON path is set in .env
// const firebaseConfig = JSON.parse(fs.readFileSync('',{encoding:'utf-8'}));
// export const firebaseProvider = new FirebaseProvider(firebaseConfig);