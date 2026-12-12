import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePathname, resolveLaunchRoute } from './routeHelper';

test('normalizePathname normalizes slashes, casing, and query strings', () => {
  assert.equal(normalizePathname(''), '/');
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/LOGIN/'), '/login');
  assert.equal(normalizePathname('signup/?ref=hero#top'), '/signup');
  assert.equal(normalizePathname('//live///demo/'), '/live/demo');
});

test('resolveLaunchRoute catches root, /live, /login, /signup without 404', () => {
  const home = resolveLaunchRoute('/');
  assert.equal(home.routeKey, 'home');
  assert.equal(home.destinationNote, null);
  assert.equal(home.isNotFound, false);

  const live = resolveLaunchRoute('/live');
  assert.equal(live.routeKey, 'live');
  assert.equal(live.isNotFound, false);
  assert.ok(live.destinationNote);

  const login = resolveLaunchRoute('/login');
  assert.equal(login.routeKey, 'login');
  assert.equal(login.isNotFound, false);
  assert.ok(login.destinationNote);

  const signup = resolveLaunchRoute('/signup');
  assert.equal(signup.routeKey, 'signup');
  assert.equal(signup.isNotFound, false);
  assert.ok(signup.destinationNote);
});

test('resolveLaunchRoute catches arbitrary nested paths cleanly', () => {
  const arbitrary = resolveLaunchRoute('/workspaces/acme/contacts');
  assert.equal(arbitrary.routeKey, 'catch-all');
  assert.equal(arbitrary.normalizedPath, '/workspaces/acme/contacts');
  assert.equal(arbitrary.isNotFound, false);
  assert.ok(arbitrary.destinationNote);
});
