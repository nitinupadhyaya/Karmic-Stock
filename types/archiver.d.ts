declare module 'archiver' {
  import { EventEmitter } from 'events';
  interface ArchiverOptions {
    zlib?: { level: number };
  }
  interface AppendOptions {
    name?: string;
  }
  interface FileOptions {
    name?: string;
  }
  interface Archiver extends EventEmitter {
    append(source: Buffer | string, options?: AppendOptions): Archiver;
    file(path: string, options?: FileOptions): Archiver;
    finalize(): Promise<void>;
  }
  function archiver(format: string, options?: ArchiverOptions): Archiver;
  export = archiver;
}
