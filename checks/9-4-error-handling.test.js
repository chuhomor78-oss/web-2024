import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import path from "path";
import os from "os";
import fs from "fs";
import { move } from "../10-async/solutions/4-error-handling.js";


test("move1", (done) => {
  move("__tests__/missing/none", "__tests__/missing/none2", (error) => {
    expect(error).not.toBeNull();
    expect(error.syscall).toBe("open");
    expect(error.code).toBe("ENOENT");
    done();
  });
});


test("move2", (done) => {
  //const dirname = fs.mkdtempSync(path.join(work, "test-"));
  const dirname = fs.mkdtempSync(`${work}/`);
  const from = path.join(dirname, "source");
  fs.writeFileSync(from, "haha");
  move(from, "__tests__/missing/none", (error) => {
    expect(error).not.toBeNull();
    const exists1 = fs.existsSync(from);
    expect(exists1).toBe(true);
    done();
  });
});


test("move3", (done) => {
  //const dirname = fs.mkdtempSync(path.join(work, "test-"));
  const dirname = fs.mkdtempSync(`${work}/`);
  const to = path.join(dirname, "dest");
  move("__tests__/readonly/file", to, (error) => {
    expect(error).not.toBeNull();
    done();
  });
});


test("move4", (done) => {
  //const dirname = fs.mkdtempSync(path.join(work, "test-"));
  const dirname = fs.mkdtempSync(`${work}/`);
  const from = path.join(dirname, "source");
  fs.writeFileSync(from, "haha");
  const to = path.join(dirname, "dest");
  move(from, to, (error) => {
    expect(error).toBeNull();
    const exists1 = fs.existsSync(from);
    expect(exists1).toBe(false);
    const exists2 = fs.existsSync(to);
    expect(exists2).toBe(true);
    const content = fs.readFileSync(to, "utf-8");
    expect(content).toBe("haha");
    done();
  });
});
