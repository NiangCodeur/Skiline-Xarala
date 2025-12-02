export type logo = {
    name: string,
    logo: string,
}

export interface TitleSectionProps {
  titre: string,
  sousTitre: string,
  description?: string,
}

export interface CardProps {
  title: string;
  content: string;
  icon: React.ReactNode;
  image?: string,
}

export interface Service {
  id: number;
  title: string;
  description: string;
  link: string;
}
