// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({

  testDir: './tests',
  // customized time out
  timeout : 100*1000,
  //orelse uing except tfor timeout

  expect:{
     timeout : 50*1000,
  },
  projects:[
    {
      name:"safari",
       use:{
    browserName:'webkit',
        headless: true,
        args: ["--start-maximized"],
        screenshot :'on',
        trace:'off',
  }
},
{

  name:"chrome",
       use:{
    browserName:'chromium',
        headless: false,
        args: ["--start-maximized"],
        screenshot :'on',
        trace:'off',
        ...devices['Nokia Lumia 520 landscape']
}
  
  },

    
  ],
  reporter:'html',
  use:{
    browserName:'chromium',
        headless: false,
        args: ["--start-maximized"],
        screenshot :'on',
        trace:'off',
  },
  
});
// export the config file we access everywhere in the project
module.exports =config

