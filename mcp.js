#!/usr/bin/env node
import { randomUUID } from 'node:crypto'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js'
import { createAgent, instructions } from './core/agent.js'
import pkg from './package.json' with { type: 'json' }

const {values} = parseArgs({options:{root:{type:'string'},owner:{type:'string'}}})
const server = new Server({name:'blockbench-mcp-new',version:pkg.version}, {
  capabilities:{tools:{listChanged:true}},
  instructions
})
const owner = values.owner || process.env.BLOCKBENCH_MCP_NEW_OWNER || randomUUID()
const agent = createAgent(`stdio/${owner}`,resolve(values.root || '.'),()=>{
  if (server.transport) server.sendToolListChanged().catch(error=>console.error(error.message))
})
server.setRequestHandler(ListToolsRequestSchema,()=>({tools:agent.tools()}))
server.setRequestHandler(CallToolRequestSchema,({params})=>agent.call(params.name,params.arguments))
server.onclose = ()=>agent.close()
await server.connect(new StdioServerTransport())
