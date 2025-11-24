// import {z} from 'zod'

// let authors: any[] = []


// export const getAuthors = (req: any, res: { send: (arg0: any[]) => void }) => {
//   console.log(`Authors in database: ${JSON.stringify(authors)}`) 
//   res.send(authors)
// }


// export const createAuthors = (req: { body: any }, res: { status: (arg0: number) => { (): any; new(): any; send: { (arg0: any): void; new(): any } } }) => {
//   const author = req.body

 
//   const newAuthor = { ...author, password: z.string() }

//   authors.push(newAuthor)

//   res.status(201).send(newAuthor) 
// }
