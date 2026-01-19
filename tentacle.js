import { createHelia } from 'helia'
import { createOrbitDB } from '@orbitdb/core'

async function startNode() {
  try {
    console.log("🐙 Initializing Medusa-Net on Node 18...");
    
    const helia = await createHelia()
    const orbitdb = await createOrbitDB({ helia })

    // Open a database
    const db = await orbitdb.open('medusa-records')

    console.log("-----------------------------------------")
    console.log("✅ NODE ONLINE (Lubuntu Legacy Mode)")
    console.log("Address:", db.address)
    console.log("-----------------------------------------")

    // Test a write
    await db.add({ msg: 'Hello from the disaster zone' })
    
    const all = await db.all()
    console.log("Database Content:", all)

  } catch (err) {
    console.error("❌ Failed to start:", err)
  }
}

startNode()