export const profile = {
  name: 'Ali Qasim Khundmiri Syed',
  email: 'aliqasimkhundmirisyed@gmail.com',
  github: 'https://github.com/aliqasim54321',
  linkedin: 'https://www.linkedin.com/in/aliqasim54321/',
};

export function prepareMessage(input: { name: string; email: string; subject: string; message: string }) {
  return `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nSubject: ${input.subject.trim()}\n\n${input.message.trim()}`;
}
