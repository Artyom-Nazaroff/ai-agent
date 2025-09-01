import { IEntrypoint } from './interface';

export class TelegramEntryPoint implements IEntrypoint {
	run(): Promise<void> | void {
		console.log('Telegram started');
	}
}
