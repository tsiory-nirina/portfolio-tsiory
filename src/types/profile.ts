export interface ProfileHighlight {
  label: string;
  value: string;
}

export interface Profile {
  name: string;
  fullName: string;
  title: string;
  animatedTitles: string[];
  tagline: string;
  bio: string[];
  email: string;
  phone: string;
  location: string;
  avatar: string;
  avatarDesign: string;
  resumeUrl: string;
  resumeDevUrl: string;
  portfolioPdfUrl: string;
  highlights: ProfileHighlight[];
}
