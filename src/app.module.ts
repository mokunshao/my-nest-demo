// src/app.module.ts

import { Module } from '@nestjs/common'

// ── 原有模块（不动）────────────────────────────────────
import { PrismaModule } from './prisma/prisma.module.js'
import { UserModule } from './user/user.module.js'
import { PostModule } from './post/post.module.js'

// ── 新增：LangChain 相关模块 ────────────────────────────
import { ModelsModule } from './models/models.module.js'
import { PromptsModule } from './prompts/prompts.module.js'
import { ChainsModule } from './chains/chains.module.js'
import { AgentsModule } from './agents/agents.module.js'
import { MemoryModule } from './memory/memory.module.js'
import { RagModule } from './rag/rag.module.js'
import { FunctionCallingModule } from './function-calling/function-calling.module.js'

@Module({
  imports: [
    // 原有模块
    PrismaModule,
    UserModule,
    PostModule,

    // LangChain 模块（新增）
    ModelsModule,
    PromptsModule,
    ChainsModule,
    AgentsModule,
    MemoryModule,
    RagModule,
    FunctionCallingModule,
  ],
})
  export class AppModule {}