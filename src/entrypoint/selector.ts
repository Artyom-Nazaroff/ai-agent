import { CliEntrypoint } from './cli';
import { IEntrypoint } from './interface';
import { TelegramEntryPoint } from './telegram';

export async function selectEntrypoint(): Promise<IEntrypoint> {
	const args = process.argv.slice(2);
	if (args.includes('--cli')) {
		return new CliEntrypoint();
	} else if (args.includes('--telegram')) {
		return new TelegramEntryPoint();
	}
	throw new Error('No entrypoint selected');
}
