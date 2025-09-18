import express, {Request, Response} from "express"
import { LeetcodeQuery } from "../services/LeetcodeQuery"

const router = express.Router()
const leetcode = new LeetcodeQuery()

router.get("/single-problem", async (req : Request, res : Response) => {
    try{
        const problem = await leetcode.getProblem("TWO SUM")
        console.log(problem)
        res.send(problem)
    }
    catch(err){
        console.error(err)
    }
})

router.get("/daily", async (req : Request, res : Response) => {
    try{
        const dailyChallenge = await leetcode.getDailyProblem()
        console.log(dailyChallenge)
        res.send(dailyChallenge)
    }
    catch(err){
        console.error(err)
    }
})

router.get("/problem-list", async (req : Request, res : Response) => {
    try{
        const problems = await leetcode.getProblemList()
        console.log(problems)
        res.send(problems)
    }
    catch(err){
        console.error(err)
    }
})

export default router;