import { IEntrypoint } from './interface';

export class CliEntrypoint implements IEntrypoint {
	run(): Promise<void> | void {
		console.log('Cli started');
	}
}
