export interface IEntrypoint {
	run(): Promise<void> | void;
}
