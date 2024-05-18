import colors from 'colors';
import dayjs from 'dayjs';

export enum Level {
  emerg,
  alert,
  crit,
  error,
  warning,
  notice,
  info,
  debug
}

interface Logger {
  emerg: (mesage: string) => void;
  alert: (mesage: string) => void;
  crit: (mesage: string) => void;
  error: (mesage: string) => void;
  warning: (mesage: string) => void;
  notice: (mesage: string) => void;
  info: (mesage: string) => void;
  debug: (mesage: string) => void;
}

interface Transport {
  emerg: (mesage: string) => void;
  alert: (mesage: string) => void;
  crit: (mesage: string) => void;
  error: (mesage: string) => void;
  warning: (mesage: string) => void;
  notice: (mesage: string) => void;
  info: (mesage: string) => void;
  debug: (mesage: string) => void;
}

interface LoggerConfig {
  level: Level;
  transports: Transport[];
}

interface Info {
  date?: Date;
  message?: string;
  level?: string;
}

type Formatter = (info: Info) => string;

interface TransportConfig {
  colorzie?: boolean;
  template: Formatter[];
}

colors.setTheme({
  emerg: 'red',
  alert: 'red',
  crit: 'red',
  error: 'red',
  warning: 'yellow',
  notice: 'orange',
  info: 'green',
  debug: 'grey'
});

export const formats = {
  date:
    (format: string): Formatter =>
    ({ date = new Date() }) =>
      dayjs(date).format(format),
  message:
    (): Formatter =>
    ({ message = '' }) =>
      message,
  level:
    (): Formatter =>
    ({ level = Level[Level.info] }) =>
      level.toUpperCase()
};

export const createTemplate = (fns: Formatter[]) => {
  return (info: Info): string => {
    return fns.reduce((prev, curr) => {
      return `${prev} ${curr(info)}`;
    }, '');
  };
};

export const consoleTransport = (config: TransportConfig): Transport => {
  const createLog = (level: Level) => (msg: string) => {
    if (!config.colorzie) {
      console.log(msg);
      return;
    }

    const levelString = Level[level] as keyof Transport;

    const template = createTemplate(config.template);

    console.log(
      colors[levelString](
        template({
          date: new Date(),
          message: msg,
          level: levelString
        })
      )
    );
  };

  return {
    emerg: createLog(Level.emerg),
    alert: createLog(Level.alert),
    crit: createLog(Level.crit),
    error: createLog(Level.error),
    warning: createLog(Level.warning),
    notice: createLog(Level.notice),
    info: createLog(Level.info),
    debug: createLog(Level.debug)
  };
};

export const createLogger = (loggerConfig: LoggerConfig): Logger => {
  const createLog = (level: Level) => (msg?: string) => {
    const levelString = Level[level] as keyof Transport;
    loggerConfig.transports.forEach(transport => {
      if (level > loggerConfig.level) {
        return;
      }
      transport[levelString](msg!);
    });
  };

  return {
    emerg: createLog(Level.emerg),
    alert: createLog(Level.alert),
    crit: createLog(Level.crit),
    error: createLog(Level.error),
    warning: createLog(Level.warning),
    notice: createLog(Level.notice),
    info: createLog(Level.info),
    debug: createLog(Level.debug)
  };
};

const level = () => {
  const env = process.env.NODE_ENV || 'development';
  const isDevelopment = env === 'development';
  return isDevelopment ? Level.debug : Level.info;
};

const logger = createLogger({
  level: level(),
  transports: [
    consoleTransport({
      colorzie: true,
      template: [formats.date('YYYY-MM-DD HH:mm:ss:ms'), formats.level(), formats.message()]
    })
  ]
});

export default logger;
