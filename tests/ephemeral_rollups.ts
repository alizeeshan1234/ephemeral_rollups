import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { AnchorCounter } from "../target/types/anchor_counter";
import { PublicKey, SystemProgram } from "@solana/web3.js";

let provider = anchor.AnchorProvider.env();
anchor.setProvider(provider);

const SEED_TEST_PDA = "test-pda"; 

const program = anchor.workspace.anchorCounter as Program<AnchorCounter>;

describe("ephemeral_rollups", () => {

  let counterPda: PublicKey;

  before(async () => {
    [counterPda] = PublicKey.findProgramAddressSync(
      [Buffer.from(SEED_TEST_PDA)],
      program.programId
    );
  });

  it("Initialize Counter", async () => {
    const tx = await program.methods.initialize().accountsPartial({
      counter: counterPda,
      user: provider.wallet.publicKey,
      systemProgram: SystemProgram.programId
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  });

  it("Increment Counter", async () => {
    const tx = await program.methods.increment().accountsPartial({
      counter: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  });

  it("Delegate Counter To ER", async () => {
    const tx = await program.methods.delegate().accountsPartial({
      payer: provider.wallet.publicKey,
      pda: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  });

  it("Increment Counter on ER 1", async () => {
    const tx = await program.methods.increment().accountsPartial({
      counter: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  });

  it("Commit counter state", async () => {
    const tx = await program.methods.commit().accountsPartial({
      payer: provider.wallet.publicKey,
      counter: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  })

  it("Increment Counter on ER 2", async () => {
    const tx = await program.methods.increment().accountsPartial({
      counter: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  });

  it("Commit and Undelegate counter state", async () => {
    const tx = await program.methods.incrementAndUndelegate().accountsPartial({
      payer: provider.wallet.publicKey,
      counter: counterPda,
    }).signers([provider.wallet.payer]).rpc();

    console.log(`Transaction Signature: ${tx}`);
  })
});
