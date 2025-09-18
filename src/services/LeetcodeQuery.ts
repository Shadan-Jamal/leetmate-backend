import LeetCode,{ Problem, ProblemList , DailyChallenge } from "leetcode-query";



export class LeetcodeQuery{
    private leetcode;
    constructor(){
        this.leetcode = new LeetCode()
    }

    async getProblem (title : string) : Promise<Problem | undefined>{
        if(!title){
            return;
        }
        const titleSlug = title.toLowerCase().split(" ").join("-")
        try{
            const problem : Problem = await this.leetcode.problem(titleSlug)
            return problem
        }
        catch(err){
            console.error(err)
        }
    }

    async getDailyProblem () : Promise<Problem | undefined>{
        try{
            const dailyProblem : DailyChallenge = await this.leetcode.daily()
            return dailyProblem.question //question extends the Problem interface
        }
        catch(err){
            console.error(err)
            return;
        }
    }

    async getProblemList () : Promise<ProblemList | undefined>{
        try{
            const problems : ProblemList = await this.leetcode.problems()
            return problems
        }
        catch(err){
            console.error(err)
        }
    }
}