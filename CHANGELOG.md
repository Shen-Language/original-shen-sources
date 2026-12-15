# Shen release history

This changelog reconstructs Mark Tarver’s original Shen distributions. It covers the
[S series](#s-series), the [earlier kernels](#shen-3-to-19) and the
[first releases](#shen-1-and-2). The portable kernel maintained on GitHub has
[its own changelog](https://github.com/Shen-Language/shen-sources/blob/master/CHANGELOG.md).

Source tags begin with Shen 17. Earlier entries preserve the release history.
**Not published here** marks earlier snapshots held privately.
**Unverified archive** marks versions whose surviving copies could not be
verified as original distributions. These entries have no release tag.

Dates link to Mark’s mailing-list announcements where available. Other links
point to release notes or historical imports. Tagged entries use the archive
date, which can differ from the posting date or refer to a refreshed distribution.
**No snapshot** means no source distribution was recovered for that version.
Some entries describe development work whose public release is uncertain.

The early entries draw on the cumulative `bugfixes.txt` files bundled with
Shen 10 and 19.2. The former preserves notes dropped from later releases.
For the S series, the [legacy kernel index](https://www.shenlanguage.org/legacy.html)
and linked announcements supply the release descriptions. *Source diff* marks
additional observations from the recovered code. Gaps and partial mirrors
limit what can be attributed to a particular release.

To inspect the evidence locally, use the release tag for the full distribution
and its parent for the source change.

```sh
git show shen-19.2:bugfixes.txt
git show S43.1^ -- Sources
git diff shen-19.1 shen-19.2 -- Sources
```

## S series

### S43.1

[2026-10-12](https://groups.google.com/g/qilang/c/KX8aWX1B_Jk) · `S43.1`

Mark announced a further cleanup four days after S43. The original S43 archive is missing,
so the exact split between the two updates is unknown.

*Compared with S42*, the snapshot exports and types `char-stream?`, `read-unit-string` and
`write-string`. The test suite includes `redirect.shen` for redirecting standard output.

### S43

[2026-10-08](https://groups.google.com/g/qilang/c/KX8aWX1B_Jk) · **No snapshot**

Restored support for types with multiple arguments in the sequent compiler. Replaced the
port-specific stream predicates with the KLambda primitive `char-stream?`, removed the
unused `*system*` variable and trimmed redundant exports.

### S42

[2026-08-25](https://groups.google.com/g/qilang/c/ZnVm6Ctghl8) · `S42`

Improved how the compiler shares repeated work across pattern matches.

*Source diff.* The compiler now factors selectors recursively. The type checker also
handles a zero-argument function’s result type separately when checking a redefinition.

### S41.2

[2026-07-11](https://groups.google.com/g/qilang/c/4ZVCG6VUT10) · `S41.2`

The [June 20 release](https://groups.google.com/g/qilang/c/hIv6A8nEKKw) restored a warning
when redefining a function changes its type. StLib simplified vector notation and the
`FOR` construct.

The tag preserves the July 11 refresh. Mark fixed a bug in StLib’s vector
library and uploaded the distribution again. The kernel version stayed at
S41.2 because the fix was confined to the library. The June archive has
not been recovered for a file-by-file comparison.

### S41.1

[2026-06-03](https://groups.google.com/g/qilang/c/bRjO-eYGHPs) · **Unverified archive**

Fixed `input+` inside typed definitions, including a function returning `(list number)`.
Shipped the revised sequent compiler. A rule can use `ctxt` to bind the current
assumptions and `fail` to stop a proof branch.

The surviving Git mirror could not be checked against the original ZIP.
Mark’s announcement says S41 was delayed and S40 remained the available version until this
release.

### S41

[2026-02-08](https://groups.google.com/g/qilang/c/ZCT-Sem5ffI) · `S41`

The February announcement described a smaller sequent compiler with richer context
handling and explicit failure points. A snapshot declaring version 41 survives. Its public
availability in February is uncertain.

### S40.1

[Unreleased](https://groups.google.com/g/qilang/c/ZCT-Sem5ffI) · **No snapshot**

Mark described this intermediate revision as a rewrite that shortened the sequent compiler
and improved the Prolog it generated. The work went into S41.

### S40

[2025-12-30](https://groups.google.com/g/qilang/c/ZsAzaIfSG7M) · `S40`

Improved reader diagnostics and added support for absolute paths. The bundled library
updated Shen/Tk and let users choose components during installation.

*Source diff.* Added `occurs-check?` and the path helpers `absolute` and `unabsolute`.
Some files in the archive are dated December 31.

### S39.1

[2024-08-14](https://groups.google.com/g/qilang/c/tRMVp5oXOpA) · `S39.1`

Fixed a name clash introduced in S39. *Source diff.* Prolog and Shen-YACC now use
`prolog-occurs?` for the recursive occurrence test, leaving `occurs?` available to query
the setting.

### S39

[2024-07-06](https://groups.google.com/g/qilang/c/VKRLviv8K0M) · `S39`

Extended `fn` to zero-argument functions. *Source diff.* Added queries including
`factorise?`, `tracked` and `userdefs`. The distribution now groups StLib, Tk, concurrency
and the IDE under `Lib/`.

The [legacy index](https://www.shenlanguage.org/legacy.html) lists July 5. The tag uses
July 6, matching the announcement and bundled tests.

### S38.3

[2024-05-13](https://groups.google.com/g/qilang/c/ycepolYGDb8) · `S38.3`

Fixed reported kernel issues. *Source diff.* Removed stale entries for `pprint` and
`interror` from the arity table and stopped exporting `pprint`.

### S38.2

[2024-04-23](https://groups.google.com/g/qilang/c/qp6ivkdv9Gw) · `S38.2`

Corrected the REPL history commands `%` and `!`, including handling an empty argument
after `!`.

### S38.1

[2024-03-19](https://groups.google.com/g/qilang/c/jhZjJlqI0VQ) · `S38.1`

Fixed a regression in `shen.process-def` introduced in S38 and reported by
Bruno Deferrari. *Source diff.* Macro registration now passes `(fn F)` to
`record-macro`.

### S38

[2024-02-01](https://groups.google.com/g/qilang/c/r_Mu0Xsfu0Q) · `S38`

Reorganized macro processing around shared tests. Mark reported a twofold reader speedup.

### S37.1

[2024-01-12](https://groups.google.com/g/qilang/c/_8oTjPQleRE/m/_kMmvvfPBwAJ) · `S37.1`

Restored a check in `factor-recognisors` that skips factorization when the
patterns have no overlapping tests to share.

### S37

[2024-01-10](https://groups.google.com/g/qilang/c/tOhMFxKEzHg) · `S37`

Improved factorization of compiled patterns. *Source diff.* The compiler now treats
repeated recognition tests and selector expressions separately.

### S36

[2023-12-14](https://groups.google.com/g/qilang/c/I6qo7ym1rN8) · `S36`

Isolated the working storage for Prolog calls and reused memory when adding and retracting
clauses.

### S35

[2023-10-02](https://groups.google.com/g/qilang/c/vfK5bwmAxTQ) · `S35`

Simplified the Shen-YACC `==>` type. *Source diff.* A parser now takes the input list
directly and returns the remaining input paired with the semantic result.

### S34.6

[2023-09-04](https://groups.google.com/g/qilang/c/qxNoyfjlzEQ) · `S34.6`

Adapted the kernel for Yggdrasil. *Source diff.* The loader translates `f-error` into a
partial-function error. This is the first recovered distribution with a bundled `StLib/`
tree.

### S34.5

[2023-07-28](https://groups.google.com/g/qilang/c/g7CxNR7RCV8) · `S34.5`

Reworked the implementation of dynamic Prolog clauses, including insertion and retraction.

### S34.4

[2023-06-10](https://groups.google.com/g/qilang/c/agtIuEl6ec4) · `S34.4`

Mark announced the release on June 11. The tag follows the June 10 date
in the [legacy index](https://www.shenlanguage.org/legacy.html).

Fixed `curry-type` and corrected how `unwind-types` walks the declaration table after a
failed load.

### S34.3

[2023-03-27](https://groups.google.com/g/qilang/c/gb3Ihs19Owc) · `S34.3`

Fixed `destroy`. *Source diff.* It now stores the updated signature list after removing a
function.

### S34.2

[2022-12-07](https://groups.google.com/g/qilang/c/ydNNoFAGUkE) · `S34.2`

Added support for polymorphic Shen-YACC types. *Source diff.* The compiler inserts a
result annotation only when the result type contains no type variables.

### S34.1

[2022-11-27](https://groups.google.com/g/qilang/c/5qqVcRRqWGI) · `S34.1`

Fixed a type-checking error. *Source diff.* The checker builds assumptions for rule
arguments from the corresponding function type before checking the result.

### S34

[2022-10-28](https://groups.google.com/g/qilang/c/-tvy3TUia2o) · `S34`

Added dynamic clause assertion and retraction to Shen Prolog. Corrected a compiler name
clash.

The tag uses the October announcement. The legacy index repeats the date of S33.01.

### S33.01

[2022-09-09](https://groups.google.com/g/qilang/c/qjMjESjAVzg) · `S33.01`

Mark announced availability on September 8. The tag follows the September 9
date in the [legacy index](https://www.shenlanguage.org/legacy.html).

Introduced `foreign` for calls into the host language. The REPL now ignores stray
whitespace in `!` and `%` history commands.

### S32.03

[2022-07-30](https://groups.google.com/g/qilang/c/1H-J9-v6mBE) · `S32.03`

Fixed `integer?` in the backend and corrected spurious mode declarations in the sequent
compiler.

### S32.02

[2022-07-20](https://groups.google.com/g/qilang/c/WB37wnoL_as) · `S32.02`

Corrected lambda expressions in Horn clauses. *Source diff.* The Prolog compiler now
explicitly extracts free variables.

### S32.01

[2022-05-15](https://groups.google.com/g/qilang/c/haKRUZyNen4) · `S32.01`

Fixed calls with more arguments than the function’s declared arity. *Source diff.* The
reader applies the extra arguments through `(fn F)`.

### S32

[2022-02-11](https://groups.google.com/g/qilang/c/ywJQjKbF85U) · `S32`

Corrected type synonym expansion and the handling of repeated variables in type patterns.

### S31.03

[2021-12-13](https://www.shenlanguage.org/legacy.html) · `S31.03`

Protected type and arity information when an attempt to redefine a system function fails.

### S31.02

[2021-11-15](https://www.shenlanguage.org/legacy.html) · `S31.02`

Moved Common Lisp backend functions into the `cl` package. *Source diff.* The compiler
removes `protect` wrappers from rules before generating KLambda.

### S31.01

[2021-11-01](https://groups.google.com/g/qilang/c/NjHeV1Uiq9o/m/gqJA2St2AgAJ) · `S31.01`

Mark replaced an experimental upload with the intended S31 distribution.
He described this as a correction to S31. The [legacy index](https://www.shenlanguage.org/legacy.html)
lists it as S31.01.

*Source diff.* The only change under `Sources/` removes a header comment from
`prolog.shen`. The version declaration still reads 31.

### S31

[2021-10-26](https://groups.google.com/g/qilang/c/NjHeV1Uiq9o) · `S31`

Mark released the kernel under the three-clause BSD license and announced Windows builds
for SBCL and CLisp. The distribution includes a Common Lisp backend and individual
primitive implementations under `Primitives/`.

### S30

[2021-04-02](https://groups.google.com/g/qilang/c/Dj4anZh_cbc) · **No snapshot**

**Development report.** Mark bootstrapped S30 with Shen Professional 28 and was testing a
simpler installation procedure. The
[S-series history](https://www.shenlanguage.org/S-series.html) traces the kernel to Shen
Professional 30. A separate public source release remains unconfirmed.

## Shen 3 to 19

The original pre-S snapshots end at Shen 19.2. The portable project’s
19.3 and 20–22 releases belong to its own history. The later S series
grew out of Shen Professional.

### Shen 19.2

[2015-05-07](https://groups.google.com/g/qilang/c/6jTjtxr3psQ) · `shen-19.2`

Made `receive` public and registered its arity. *Source diff.* The syntax error reporter
now handles input without a list of tokens to preview, avoiding a second failure in
`shen.next-50`.

### Shen 19.1

[2015-04-28](https://github.com/Shen-Language/shen-sources/commit/26ff75e4c2ca5f897c436722ccd8745fb8f4ba98) · `shen-19.1`

Fixed variable replacement in `ebr` so it respects bindings introduced by `lambda` as well
as `/.`.

### Shen 19

[2015-04-02](https://groups.google.com/g/qilang/c/M4cYB4Z-sJk) · **Unverified archive**

The surviving tarball has no confirmed upstream provenance.

Introduced `internal`, registered the arity of `systemf` and added `EQL` to the Common
Lisp backend.

### Shen 18.1

[2015-03-31](https://groups.google.com/g/qilang/c/md1zumvBOyI) · `shen-18.1`

The first Shen 18 distribution omitted the step of compiling Shen 18 with
itself. Mark reran the compiler to regenerate KLambda and replaced some
uses of `function` with explicit lambdas. He reported that the test suite
ran faster under 18.1.

### Shen 18

[2015-03-31](https://groups.google.com/g/qilang/c/0-hhHEcVMeE) · `shen-18`

Fixed dynamic binding of `function`. *Source diff.* The archived kernel builds
symbol-table entries from function arities and registers `abort` and `absvector?`.

The notes in Shen 18.1 attribute the symbol table and arity changes to 18. The notes in
Shen 19 move them to 17.4. These changes are visible in the comparison from 17.3 to 18,
but this archive has no intervening snapshot.

### Shen 17.4

[2015-03-30](https://groups.google.com/g/qilang/c/VJNET0aqBA8) · **No snapshot**

**Design described by Mark.** Expand `function` to a lambda when the arity is known and
positive. For unknown arities, look up the function at runtime instead of assuming one
argument. The discussion does not establish a separate public release.

### Shen 17.3

[2015-03-02](https://groups.google.com/g/qilang/c/b0OWAZO5GOA) · `shen-17.3`

Mark reported fixing two of three bugs. *Source diff.* For arity zero,
`function-abstraction` now returns the symbol directly instead of constructing
a `freeze` expression.

The [March 3 update](https://groups.google.com/g/qilang/c/Abbnyvq5RnA) affected
only the Common Lisp port, which moved to version 1.8.

### Shen 17.2

[2015-02-24](https://groups.google.com/g/qilang/c/Qv4mCOvtgI0) · `shen-17.2`

Fixed `result-type` in the type checker. The reported example was a
zero-argument function declared to return a number. Shen 17.1 rejected
its numeric body when type checking was enabled.

### Shen 17.1

[2015-02-12](https://github.com/Shen-Language/shen-sources/commit/aad3a5700571c3cc30300fdb0aa7785401c6fcf1) · **Unverified archive**

Added coverage of `function` to the standard tests. Only a partial
[GitHub mirror](https://groups.google.com/g/qilang/c/bbak7cyck1Y) was recovered.
The date is the release date recorded in that mirror. The test changes
agree with the 17.1 notes in Shen 19.2’s `bugfixes.txt` and persist in
Shen 17.2. The full distribution remains unavailable.

### Shen 17

[2015-02-03](https://groups.google.com/g/qilang/c/pt1nmdcOOVU) · `shen-17`

Adopted the three-clause BSD license. The distribution bundled Windows
executables for SBCL and CLISP so users could compile Shen from source.

Shen 17 added dot notation for native Lisp calls, revised the type checker
to handle non-left-linear patterns, and corrected Shen-YACC and `protect`
handling. The Lisp backend gained faster vector access and corrected
function application.

Mark’s [notes on Shen 17](https://groups.google.com/g/qilang/c/TkH3XCKd_mo)
describe two new system functions. `unput` removes a property and `package?`
checks whether a symbol names a package. The release also made `sum` a
system function and made `systemf` return its argument.

### Shen 16

[2014-09-17](https://groups.google.com/g/qilang/c/_m3BqxPvMEc) · **Not published here**

Added `(it)`. *Source diff.* The reader records the input text so it can be retrieved as a
string.

### Shen 15.1

[2014-07-03](https://groups.google.com/g/qilang/c/mtu3ah1CEIY) · **No snapshot**

**Development report.** Mark described a revised Common Lisp backend awaiting release.
Later notes also list fixes to `subst`, the arity of `type` and cancellation of reads with
`^`. A public release under this number is unconfirmed.

### Shen 15

[2014-02-11](https://groups.google.com/g/qilang/c/xc1zzltI3Dc) · **Not published here**

Restored `kill` in Shen-YACC and expanded type synonym handling into a full rewriting
procedure.

### Shen 14.2

[2014-01-26](https://groups.google.com/g/qilang/c/L0kfIbVu-vI) · **Not published here**

Corrected an arity error in Shen-YACC.

### Shen 14.1

[2014-01-20](https://groups.google.com/g/qilang/c/HK3AQyv6-jw) · **No snapshot**

Fixed the profiler and restored the zero-argument form of `read-byte`. The release notes
also record removal of `read+`.

### Shen 14

[2013-11-27](https://groups.google.com/g/qilang/c/3DXJWo0hcRc) · **No snapshot**

Added list handling to Shen-YACC, removed `kill` and fixed `prolog?`. The release
accompanied the second edition of *The Book of Shen*. A Shen/Ruby import preserves tests
and generated KLambda only.

### Shen 13.2.1

[2013-09-03](https://groups.google.com/g/qilang/c/GP4PZbJNQw4) · **Not published here**

The SBCL distribution included an optional extension for operating-system calls and
concurrency. Other ports did not need to implement it.

### Shen 13.2

[2013-09-01](https://groups.google.com/g/qilang/c/VfWJLw0Tu5w) · **No snapshot**

The SBCL announcement describes `exec` for invoking the operating system. The bundled
notes also record a fix to `type` and zero-argument queries for `os`, `port`, `porters`,
`implementation`, `version` and `language`.

### Shen 13.1

[2013-07-25](https://groups.google.com/g/qilang/c/55OeyhPR9pQ) · **No snapshot**

Made `tc?` a zero-argument function, corrected `write-to-file` and fixed variable sharing
in the type checker.

### Shen 13

[2013-07-03](https://groups.google.com/g/qilang/c/M5iFzoxx7QQ) · **Not published here**

Switched to byte-oriented I/O. `input`, `input+` and `read` can work with a specified
stream. Corrected the number grammar in the specification.

### Shen 12

[2013-06-10](https://groups.google.com/g/qilang/c/BnXlEduKaWo) · **Not published here**

Added `kill` to Shen-YACC. The type checker now treats the result of `defmacro` as a unit
value. Moved comparison helpers such as `equal?` and `greater?` into the Shen package.

### Shen 11

[2013-05-11](https://groups.google.com/g/qilang/c/WjqdmZpkx_Q) · **Not published here**

Added an option to emit type annotations in KLambda. Fixed the missing `Native` directory
in the distribution.

### Shen 10.1

[2013-05-07](https://groups.google.com/g/qilang/c/9ALmBNOnZSA) · **No snapshot**

Corrected datatype inclusion and exclusion, including `include-all-but`. Fixed `defcc`
inside packages.

### Shen 10

[2013-04-23](https://groups.google.com/g/qilang/c/Pkc9mWXKNs0) · **Not published here**

Enabled single-line comments beginning with `\\`. Registered arities for `intern` and
`tlstr` and removed `?x` from Shen-YACC.

### Shen 9.2

[2013-03-28](https://groups.google.com/g/qilang/c/yh4peeF-YPI) · **Not published here**

Registered the arity of `absvector`, made `in` a system function and revised the Common
Lisp implementations of `absvector` and `pr`. Removed a duplicate `rcons` form.

### Shen 9.1

[2013-03-21](https://groups.google.com/g/qilang/c/JicbbUkBi4g) · **Not published here**

Refactored the type checker and corrected type rewriting and reader error handling.

### Shen 9.0

[2013-03-10](https://groups.google.com/g/qilang/c/7EJwdingCrM) · **Not published here**

Introduced Shen-YACC II with types and guards. Added `string->symbol` and made `stinput`,
`stoutput` and `inferences` zero-argument functions. Reworked printing and fixed hangs
under SBCL.

### Shen 8.0

[2013-01-22](https://groups.google.com/g/qilang/c/0K3ni7XlEvk) · **Not published here**

Added zero-argument functions and `read-from-string`. The Shen source retains the 7.1
version string, while the distributed KLambda identifies version 8.

### Shen 7.1

[2012-12-17](https://groups.google.com/g/qilang/c/MwEECJZrU6Y) · **Not published here**

Corrected `write-file`, declared the arity of `get-time` and registered `unix` as a system
function.

### Shen 7.0

[2012-10-25](https://groups.google.com/g/qilang/c/I1-m3GN3J1Y) · **Not published here**

Added `enable-type-theory` to switch Shen’s built-in type theory on or off. This lets a
language implemented in Shen supply its own typing rules.

### Shen 6.1

[2012-08-24](https://groups.google.com/g/qilang/c/_7TQizaBDys) · **Not published here**

Corrected `stoutput`, extended `str` to streams and closures, and changed the printed
failure value to `...`. Centralized initialization of globals.

### Shen 6.0

[2012-08-14](https://groups.google.com/g/qilang/c/ybnzAh-mBzc) · **Not published here**

Added `stoutput`, Unix time, `<!>` and `?x` in Shen-YACC. The reader can splice the
characters of a string into the input using `$`. Fixed the type of `stinput` and the
behavior of `fill-vector`.

### Shen 5.0

[2012-08-08](https://groups.google.com/g/qilang/c/J-hUN6nh-JY) · **Not published here**

Introduced `protect` for free variables. Removed backslash as an escape character,
corrected the type of `intern` and supplied a type for `adjoin`.

### Shen 4.2

[2012-07-17](https://groups.google.com/g/qilang/c/xkEBcaZ5GNs) · **Not published here**

Allowed `T` as a variable, corrected vector print order and made `map` and `remove` tail
recursive. The Shen source retains 4.1, while the KLambda identifies 4.2.

### Shen 4.1

[2012-05-26](https://groups.google.com/g/qilang/c/S92T5RuTK5Y) · **Not published here**

Fixed `y-or-n?` and suppressed compiler warnings in CLisp.

### Shen 4.0

[2012-05-14](https://groups.google.com/g/qilang/c/jq5BLvvW0v4) · **Not published here**

Replaced `eval-without-macros` with `eval-kl`, adopted `*stoutput*` as the standard output
stream and corrected printing of large vectors.

### Shen 3.2

[2012-04-26](https://groups.google.com/g/qilang/c/4gZYy-ZwYto) · **No snapshot**

Fixed `input+` on compound types such as `(list symbol)`. Porters needed to handle it in
`eval-without-macros`. Also corrected cut handling in the sequent compiler and synonym
expansion across declarations.

### Shen 3.1

[2012-02-21](https://groups.google.com/g/qilang/c/QjiI88ph29I) · **Not published here**

Added `string->n` for the reverse conversion from characters to numeric codes. Fixed
`tuple?` and the handling of non-compact vectors by `@v`.

### Shen 3.0

[2011-12-11](https://groups.google.com/g/qilang/c/nEH9jnsxCdI) · **Not published here**

Introduced decimal character codes in strings and the primitive `n->string`. For example,
`"c#57;"` represents `"9"`. This is the earliest source snapshot in the repository.

## Shen 1 and 2

### Shen 2.1

[2011-11-25](https://groups.google.com/g/qilang/c/42OrvhMYHUc) · **No snapshot**

Moved mathematical operations into the maths library, removed their kernel type signatures
and registered the arity of `do`.

### Shen 2.0

[2011-11-09](https://groups.google.com/g/qilang/c/OU-KAls8cDU) · **No snapshot**

Introduced double-precision arithmetic and scientific notation. Mark recommended double
precision to porters while allowing other implementations at the time.

### Shen 1.14

[2011-11-05](https://groups.google.com/g/qilang/c/fXv12DPHNRc) · **No snapshot**

Replaced the host primitive for `function` with a Shen macro to fix partial applications.
Extended `integer?` to large integers and moved more numerical functions out of the
kernel.

### Shen 1.13

[2011-11-02](https://groups.google.com/g/qilang/c/rApxbcLbe2k) · **No snapshot**

Renamed the type `error` to `exception` to avoid a name clash when type-checking
`trap-error`. The download initially pointed to 1.12.

### Shen 1.12

[2011-11-01](https://groups.google.com/g/qilang/c/Cg_JolqUdpI) · **No snapshot**

Revised `floor`, added `ceiling` and moved `mod` to the maths library. Windows executables
and installation instructions accompanied the release.

### Shen 1.11

[2011-10-30](https://groups.google.com/g/qilang/c/5KTM_UkWePo) · **No snapshot**

**Prerelease report.** CLisp and SBCL builds were being tested. The notes record a fix to
variable replacement inside `let`.

### Shen 1.10

[2011-10-26](https://groups.google.com/g/qilang/c/RnAqeLozuBo) · **No snapshot**

Corrected `str` and revised macro expansion and the processing of `defmacro`.

### Shen 1.9

[2011-10](https://groups.google.com/g/qilang/c/joSJBjKz9Ng) · **No snapshot**

Added `hdstr`, supplied missing arities for `findall` and `hdv`, and corrected the types
of `intern` and `write-to-file`. Mark described the fixes on October 12. A
[user report](https://groups.google.com/g/qilang/c/TZBrip-ESEQ) confirms use by October
15.

### Shen 1.8

[2011-09-27](https://groups.google.com/g/qilang/c/_D04jTPte7c) · **No snapshot**

Mark announced four fixes across three source files. The announcement gives no individual
descriptions.

### Shen 1.7

[2011-09-23](https://groups.google.com/g/qilang/c/ZFMf5oqsymg) · **No snapshot**

Mark announced the first CLisp distribution, with documentation and installers for
Windows, Linux and OS X.

### Earlier development

In a [July 2011 progress report](https://groups.google.com/g/qilang/c/LNdCvaF9xxs),
Mark described optimization work between versions 0.1 and 1.3. On
[August 12](https://groups.google.com/g/qilang/c/PvzBCBHoDa0), he reported
sending 1.6 to the Scheme and JavaScript teams for portability testing.
These are development milestones. Neither report establishes a public
source release.
