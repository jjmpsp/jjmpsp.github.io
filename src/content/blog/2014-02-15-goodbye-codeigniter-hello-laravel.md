---
title: "Goodbye CodeIgniter, Hello Laravel"
description: "Why I'm finally moving away from the 'include everything' pattern to a modern dependency injection container."
date: "2014-02-15"
tags: ["PHP", "Laravel", "CodeIgniter", "Frameworks", "Backend", "Web Development"]
archived: true
---

I've built dozens of sites with **CodeIgniter**. It was fast, simple, and the documentation was excellent. But lately, it feels... old.

The lack of namespacing (PHP 5.3 is standard now, come on!), the singleton pattern abuse, and the difficulty in unit testing controllers has pushed me to look for alternatives.

<!--more-->

## What's wrong with CodeIgniter?

Nothing, if you're building a small site and want to get it out of the door quickly. That's always been its strength. The problems start when a project grows:

- **Everything hangs off `$this`.** Models, libraries, the database, and helpers all get loaded into the controller with `$this->load->...`. It's handy, but it means every class secretly depends on one giant super-object.
- **No namespaces.** Class names have to be unique across the whole app, so you end up with names like `User_model` and `MY_Controller`.
- **Testing is painful.** Because everything reaches out to the global CodeIgniter instance, it's really hard to swap out a dependency (like the database) for a fake one in a unit test.
- **No package manager.** Third-party code gets downloaded as a zip and dropped into a folder. Updating it is a manual job that nobody ever does.

## Enter Laravel 4

I tried **Laravel** this week, and it feels like a breath of fresh air.

- **Composer:** Finally, proper package management. No more downloading zip files and dropping them into a `libraries` folder.
- **Eloquent ORM:** `User::find(1)->posts` is infinitely more readable than `$this->db->get_where(...)`.
- **Blade:** A templating engine that actually makes sense.
- **Artisan:** A command line interface for my framework? Generating boilerplate code? Yes please.

Let's look at a few of these side by side.

### Getting a user's posts

The CodeIgniter way:

```php
$this->load->model('post_model');
$query = $this->db->get_where('posts', array('user_id' => 1));
$posts = $query->result();
```

The Laravel way, once you've told Eloquent that a user `hasMany` posts:

```php
class User extends Eloquent {
    public function posts()
    {
        return $this->hasMany('Post');
    }
}

$posts = User::find(1)->posts;
```

It reads like English. I love it.

### Routes in one place

In CodeIgniter the URL is worked out from the controller and method names, with a `routes.php` file for overrides. In Laravel, every route is defined explicitly, which makes it dead easy to see what your app actually does:

```php
Route::get('users/{id}', 'UserController@show');
Route::post('users', 'UserController@store');
```

### Templates with Blade

```php
@foreach ($posts as $post)
    <h2>{{{ $post->title }}}</h2>
@endforeach
```

A little gotcha for anyone else switching over: in Laravel 4, `{{ }}` echoes the value *as is*, while the triple braces `{{{ }}}` escape it. Use the triple braces for anything a user has typed in, or you're opening yourself up to cross-site scripting.

### Artisan and migrations

Database changes are now proper code that lives in version control, instead of SQL files I email to myself:

```bash
php artisan migrate:make create_posts_table
php artisan migrate
```

## The IoC container

It's a steep learning curve understanding the *IoC (Inversion of Control)* container, but the code I'm writing is cleaner, more decoupled, and actually testable.

The short version is that instead of a class creating the things it needs, it asks for them in its constructor and Laravel hands them over:

```php
class UserController extends BaseController {

    protected $users;

    public function __construct(UserRepositoryInterface $users)
    {
        $this->users = $users;
    }

    public function show($id)
    {
        return View::make('users.show', array('user' => $this->users->find($id)));
    }
}

// Tell Laravel which class to use for the interface
App::bind('UserRepositoryInterface', 'EloquentUserRepository');
```

In my tests I can now bind a fake repository instead of the real one, and the controller doesn't know or care. Try doing that cleanly in CodeIgniter!

## Moving on

CodeIgniter served me well, but it's time to move on. If you're still on CodeIgniter and starting a new project, I'd really recommend giving Laravel a weekend. The first few hours are a bit confusing, but you'll come out the other side writing much better PHP.
