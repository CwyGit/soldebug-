import type { NextApiRequest, NextApiResponse } from 'next';

interface AnalysisRequest {
    errorMessage: string;
    errorType: 'anchor' | 'solana' | 'rust';
}

interface AnalysisResult {
    summary: string;
    rootCause: string;
    fixSteps: string[];
    codeExample?: {
        before: string;
        after: string;
    };
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<AnalysisResult | { error: string }>
) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { errorMessage, errorType }: AnalysisRequest = req.body;

        if (!errorMessage) {
            return res.status(400).json({ error: 'Error message is required' });
        }

        // Mock logic for now to ensure connectivity
        const mockResult = getMockAnalysis(errorType || 'anchor');
        return res.status(200).json(mockResult);

    } catch (error) {
        console.error('Analysis error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

// Fallback mock analysis
function getMockAnalysis(errorType: string): AnalysisResult {
    const mockAnalyses: Record<string, AnalysisResult> = {
        anchor: {
            summary: "Missing 8-byte instruction discriminator in your Anchor program call",
            rootCause: "The instruction being called doesn't match any instruction in your program's IDL. This usually happens when you rebuild your program but forget to update the IDL file, or when you're calling a non-existent instruction.",
            fixSteps: [
                "Run `anchor build` to rebuild your program",
                "Run `anchor deploy` to deploy the updated program",
                "Delete target/idl folder if it exists",
                "Regenerate your client code with the new IDL",
                "Make sure your instruction name matches exactly"
            ],
            codeExample: {
                before: `// Wrong: Instruction name doesn't match
pub fn tranfer(ctx: Context<Transfer>) -> Result<()> {
  // typo in function name
}`,
                after: `// Correct: Exact match with IDL
pub fn transfer(ctx: Context<Transfer>) -> Result<()> {
  // function name matches IDL exactly
}`
            }
        },
        solana: {
            summary: "Account doesn't have enough SOL for rent-exemption",
            rootCause: "Solana requires all accounts to maintain a minimum balance (rent) to stay on-chain. This account was created but doesn't have enough SOL deposited to cover the rent-exempt minimum.",
            fixSteps: [
                "Calculate rent-exempt minimum: `solana rent <account-size>`",
                "Transfer enough SOL to cover rent (typically 0.002-0.01 SOL)",
                "Or use `SystemProgram::create_account` with sufficient lamports",
                "Check current balance: `solana balance <address>`"
            ]
        },
        rust: {
            summary: "Function returns u64 but signature expects unit type ()",
            rootCause: "The function signature declares it returns nothing `-> Result<()>` but you're trying to return a u64 value. Rust's type system caught this mismatch.",
            fixSteps: [
                "Change return type to `-> Result<u64>` if you want to return amount",
                "Or remove `Ok(amount)` and return `Ok(())` instead",
                "Or store amount somewhere and return Ok(())"
            ],
            codeExample: {
                before: `pub fn calculate(ctx: Context<Calculate>) -> Result<()> {
  let amount = 100;
  Ok(amount) // ❌ trying to return u64
}`,
                after: `pub fn calculate(ctx: Context<Calculate>) -> Result<u64> {
  let amount = 100;
  Ok(amount) // ✅ return type matches
}`
            }
        }
    };

    return mockAnalyses[errorType] || mockAnalyses.anchor;
}
