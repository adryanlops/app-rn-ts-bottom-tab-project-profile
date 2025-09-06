import { Linking } from "react-native";

export async function linkedinLink(){
    const url = 'https://www.linkedin.com/in/adryanlopes/';
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Não foi possível abrir a URL: ${url}`);
    }
  };

  export async function instagramkLink(){
    const url = 'https://instagram.com/https_marrom';

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Não foi possível abrir a URL: ${url}`);
    }
  };

  export async function githubkLink(){
    const url = 'https://github.com/adryanlops';

    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      console.log(`Não foi possível abrir a URL: ${url}`);
    }
  };

  export async function contactEmail(){
    const email = "adylopesk8@gmail.com";
    const subject = "Contato via App";
    const url = `mailto:${email}?subject=${encodeURIComponent(
      subject)}`;

    Linking.openURL(url).catch(() =>
      alert("Não foi possível abrir o app de e-mail")
    );
  };