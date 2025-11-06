export type StartupCardType = {
  title: string,
    description: string,
    imageUrl: string,
    author: { _id: number, name: string },
    views: number,
    votes: number,
    category: string,
    createdAt: string,
}
