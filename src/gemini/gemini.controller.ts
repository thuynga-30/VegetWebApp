
import { Body, Controller, Post } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { ChatGeminiDto } from './dto/chat-gemini.dto';

@Controller('gemini')
export class GeminiController {
  constructor(private readonly geminiService: GeminiService) {}

  @Post('chat')
  async chat(@Body() body: ChatGeminiDto) {
    const response = await this.geminiService.generateText(body.message);

    return {
      success: true,
      message: 'Gemini phản hồi thành công.',
      data: {
        reply: response.reply,
        ingredients: response.ingredients,
        products: response.products,
      },
    };
  }
}
