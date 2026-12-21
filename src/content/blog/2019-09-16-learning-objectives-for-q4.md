---
title: Learning Objectives for Quarter 4 of 2019
date: 2019-09-16
tags: ["Learning", "Python", "Data Science", "Machine Learning"]
description: My learning goals for the end of 2019 (Python for data science, machine learning, and deep learning with IBM's courses), plus my notes on pandas and NumPy so far.
archived: true
---

<div class="card mb-3">
<img class="card-img-top" src="/static/img/posts/learning-objectives-2019/spiderman-studying.jpg" alt="Spiderman studying" />
<div class="card-body bg-light">
<div class="card-text">Spiderman studies too.</div>
</div>
</div>

As the final quarter of 2019 has approached us, I'm setting out some personal learning objectives for the next 3 months. This post describes my learning objectives and why I've chosen those particular subjects.

Why? Because I like to stay on top of the game with all things computing.

<!--more-->

## The objectives

My focus this quarter is **data science and machine learning with Python**, working through IBM's free training courses:

1. **Python for Data Science (PY0101EN)**
2. **The Applied Data Science with Python learning path**
3. **Machine Learning with Python**
4. **Deep Learning with TensorFlow (ML0120ENv2)**

### 1. Python for Data Science (PY0101EN)

This course shouldn't be too much of a challenge for me as I already have a background in Python Development, however the 'programming with pandas' part of the course is something I need to focus on as I have no prior experience of using this library.

What it covers:

- **Module 1, Python basics:** types, expressions, variables, and string operations.
- **Module 2, data structures:** lists, tuples, sets, and dictionaries.
- **Module 3, programming fundamentals:** conditions, loops, functions, objects, and classes.
- **Module 4, working with data:** reading and writing files, and loading and saving data with pandas.

**Status: done!** Final exam: 25 out of 25 (100%).

### 2. Applied Data Science with Python

A learning path that builds on the course above: coding in Python for data science, then analysing and visualising data with packages like scikit-learn, Matplotlib, and Bokeh. The goals are:

- proficiency in programming in Python for data science,
- proficiency in analysing data using pandas, and
- proficiency in creating visualisations with Python libraries such as Matplotlib, Seaborn, and Folium.

### 3. Machine Learning with Python

The basics of machine learning: supervised vs unsupervised learning, and how statistical modelling relates to machine learning. The modules are:

- **Regression:** simple, multiple, and non-linear regression, and how to evaluate regression models.
- **Classification:** k-nearest neighbours, decision trees, logistic regression, and support vector machines.
- **Clustering:** k-means, hierarchical clustering, and DBSCAN.
- **Recommender systems:** content-based recommendations and collaborative filtering.

The labs use scikit-learn, so this is where the theory turns into something practical.

### 4. Deep Learning with TensorFlow

The most ambitious one. "Shallow" neural networks have an input layer, one hidden layer, and an output layer. Deep networks have many hidden layers, which lets them find structure in unlabelled, unstructured data like images, sound, and text.

The course uses Google's TensorFlow library and covers:

- **TensorFlow basics:** linear, non-linear, and logistic regression, and activation functions.
- **Convolutional Neural Networks (CNNs)**, mostly used for images.
- **Recurrent Neural Networks (RNNs)** and LSTMs, for sequences like text.
- **Unsupervised learning** with Restricted Boltzmann Machines.
- **Autoencoders** and Deep Belief Networks.

## My notes so far

Here's what I've picked up from the first course, mostly so future me has something to look back at.

### pandas

pandas is a popular library for data analysis. It's built around **dataframes**, which are made up of rows and columns, a bit like a spreadsheet. You can use the `head()` method to look at the first 5 rows:

```python
import pandas as pd

df = pd.read_csv('file1.csv')
df.head()

df.loc[0, "Artist"]  # Nirvana
```

(The course used `df.ix[...]`, but `ix` is deprecated in recent versions of pandas. Use `loc` for labels and `iloc` for positions instead.)

### NumPy

NumPy is a library for scientific computing. Its arrays are more efficient than normal Python lists: they use less memory and are much faster for maths. See the [official docs](https://numpy.org/doc/) for more information.

Creating, indexing, and slicing arrays:

```python
import numpy as np

a = np.array([0, 1, 2, 3, 4])
type(a)   # numpy.ndarray
a.size    # 5 - number of elements
a.shape   # (5,)
a.ndim    # 1 - number of dimensions

d = a[1:4]  # elements at index 1, 2 and 3 -> array([1, 2, 3])
```

And a first plot with Matplotlib (in a Jupyter notebook):

```python
import matplotlib.pyplot as plt
%matplotlib inline

x = np.linspace(0, 2 * np.pi, 100)
y = np.sin(x)
plt.plot(x, y)
```

### The question that caught me out

From the Module 2 quiz:

> After applying the following method, `L.append(['a','b'])`, the following list will only be one element longer. True or False?

I chose False, as I didn't completely understand the question (there's no list shown!). The answer is actually **True**. `append()` adds whatever you give it as a *single* element, so the whole list `['a', 'b']` goes in as one item:

```python
L = [1, 2]
L.append(['a', 'b'])
print(L)       # [1, 2, ['a', 'b']]
print(len(L))  # 3 - one element longer

L = [1, 2]
L.extend(['a', 'b'])
print(L)       # [1, 2, 'a', 'b'] - two elements longer
```

If you want to add each item separately, that's what `extend()` is for.

Are you learning anything new this quarter?
