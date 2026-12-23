import {
  IsNotEmpty,
  IsString,
  MaxLength,
} from 'class-validator';

export class ChatGeminiDto {
  @IsString({ message: 'Nội dung câu hỏi phải là chuỗi.' })
    @IsNotEmpty({ message: 'Vui lòng nhập câu hỏi.' })
    @MaxLength(2000, {
        message: 'Câu hỏi không được vượt quá 2000 ký tự.',
    })
    message!: string;
}
